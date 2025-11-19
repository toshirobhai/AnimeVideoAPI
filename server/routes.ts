import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import express from "express";
import path from "path";
import fs from "fs/promises";
import ffmpeg from "fluent-ffmpeg";
import ffmpegPath from "@ffmpeg-installer/ffmpeg";

ffmpeg.setFfmpegPath(ffmpegPath.path);

interface VideoMetadata {
  id: string;
  url: string;
  thumbnail: string;
  duration: number;
  quality: string;
  filename: string;
}

async function getVideoFiles(videosDir: string): Promise<string[]> {
  try {
    const files = await fs.readdir(videosDir);
    const videoExtensions = ['.mp4', '.mov', '.webm', '.mkv'];
    return files.filter(file => 
      videoExtensions.some(ext => file.toLowerCase().endsWith(ext))
    );
  } catch (error) {
    return [];
  }
}

async function generateThumbnail(
  videoPath: string, 
  thumbnailPath: string
): Promise<void> {
  return new Promise((resolve, reject) => {
    ffmpeg(videoPath)
      .screenshots({
        count: 1,
        filename: path.basename(thumbnailPath),
        folder: path.dirname(thumbnailPath),
        timemarks: ['50%']
      })
      .on('end', () => resolve())
      .on('error', (err: Error) => reject(err));
  });
}

async function getVideoMetadata(videoPath: string): Promise<{
  duration: number;
  quality: string;
}> {
  return new Promise((resolve, reject) => {
    ffmpeg.ffprobe(videoPath, (err: any, metadata: any) => {
      if (err) {
        reject(err);
        return;
      }

      const duration = metadata.format.duration || 0;
      const videoStream = metadata.streams.find((s: any) => s.codec_type === 'video');
      const width = videoStream?.width || 0;
      const height = videoStream?.height || 0;
      
      let quality = 'SD';
      if (height >= 2160) quality = '4K';
      else if (height >= 1080) quality = 'FHD';
      else if (height >= 720) quality = 'HD';

      resolve({ duration, quality });
    });
  });
}

export async function registerRoutes(app: Express): Promise<Server> {
  app.use('/videos', express.static(path.join(process.cwd(), 'client/public/videos')));
  app.use('/thumbnails', express.static(path.join(process.cwd(), 'client/public/thumbnails')));

  app.get('/api/anime-edits', async (req, res) => {
    try {
      res.setHeader('Access-Control-Allow-Origin', '*');
      res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
      res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

      const keyword = req.query.keyword as string | undefined;
      const countParam = req.query.count as string | undefined;
      const count = countParam ? Math.min(Math.max(parseInt(countParam), 1), 20) : 1;

      const videosDir = path.join(process.cwd(), 'client/public/videos');
      const thumbnailsDir = path.join(process.cwd(), 'client/public/thumbnails');

      await fs.mkdir(videosDir, { recursive: true });
      await fs.mkdir(thumbnailsDir, { recursive: true });

      const videoFiles = await getVideoFiles(videosDir);

      if (videoFiles.length === 0) {
        return res.json([]);
      }

      let filteredVideos = videoFiles;
      if (keyword) {
        const filtered = videoFiles.filter(file => 
          file.toLowerCase().includes(keyword.toLowerCase())
        );
        if (filtered.length > 0) {
          filteredVideos = filtered;
        }
      }

      const shuffled = filteredVideos.sort(() => Math.random() - 0.5);
      const selectedVideos = shuffled.slice(0, count);

      const results: VideoMetadata[] = [];

      for (const videoFile of selectedVideos) {
        const videoPath = path.join(videosDir, videoFile);
        const videoNameWithoutExt = path.parse(videoFile).name;
        const thumbnailFilename = `${videoNameWithoutExt}.jpg`;
        const thumbnailPath = path.join(thumbnailsDir, thumbnailFilename);

        try {
          await fs.access(thumbnailPath);
        } catch {
          await generateThumbnail(videoPath, thumbnailPath);
        }

        const { duration, quality } = await getVideoMetadata(videoPath);

        results.push({
          id: videoNameWithoutExt,
          url: `/videos/${videoFile}`,
          thumbnail: `/thumbnails/${thumbnailFilename}`,
          duration: Math.round(duration),
          quality,
          filename: videoFile
        });
      }

      res.json(results);
    } catch (error) {
      console.error('Error processing anime-edits request:', error);
      res.status(500).json({ 
        error: 'Internal server error',
        message: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  });

  app.options('/api/anime-edits', (req, res) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    res.sendStatus(204);
  });

  const httpServer = createServer(app);

  return httpServer;
}

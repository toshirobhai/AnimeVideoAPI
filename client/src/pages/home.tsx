import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import HeroSection from "@/components/HeroSection";
import SearchBar from "@/components/SearchBar";
import VideoCard from "@/components/VideoCard";
import VideoPlayer from "@/components/VideoPlayer";
import EmptyState from "@/components/EmptyState";
import LoadingSkeleton from "@/components/LoadingSkeleton";

interface Video {
  id: string;
  url: string;
  thumbnail: string;
  duration: number;
  quality: string;
  filename: string;
}

export default function Home() {
  const [searchKeyword, setSearchKeyword] = useState("");
  const [debouncedKeyword, setDebouncedKeyword] = useState("");
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedKeyword(searchKeyword);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchKeyword]);

  const { data: videos, isLoading } = useQuery<Video[]>({
    queryKey: ['/api/anime-edits', { keyword: debouncedKeyword || undefined, count: 20 }],
  });

  const featuredVideo = videos?.[0];

  return (
    <div className="min-h-screen bg-background">
      {featuredVideo && !debouncedKeyword && (
        <HeroSection
          title={featuredVideo.filename.replace(/\.(mp4|mov|webm|mkv)$/i, "")}
          thumbnail={featuredVideo.thumbnail}
          quality={featuredVideo.quality}
          duration={featuredVideo.duration}
          onPlay={() => setSelectedVideo(featuredVideo)}
        />
      )}

      <div className={`${featuredVideo && !debouncedKeyword ? 'sticky top-4 z-40' : 'pt-12'}`}>
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="py-6 flex justify-center">
            <div className="w-full max-w-2xl backdrop-blur-sm bg-card/50 rounded-full p-2 border border-border/50">
              <SearchBar
                value={searchKeyword}
                onChange={setSearchKeyword}
                placeholder="Search anime edits..."
              />
            </div>
          </div>
        </div>
      </div>

      <main className="container mx-auto px-6 py-12 max-w-7xl">
        <div className="mb-8">
          <h2 className="text-3xl font-display font-semibold mb-2" data-testid="text-section-title">
            {debouncedKeyword ? `Search Results for "${debouncedKeyword}"` : "All Anime Edits"}
          </h2>
          {videos && videos.length > 0 && (
            <p className="text-muted-foreground" data-testid="text-video-count">
              {videos.length} {videos.length === 1 ? 'video' : 'videos'} found
            </p>
          )}
        </div>

        {isLoading ? (
          <LoadingSkeleton count={8} />
        ) : videos && videos.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6" data-testid="grid-videos">
            {videos.map((video) => (
              <VideoCard
                key={video.id}
                id={video.id}
                thumbnail={video.thumbnail}
                filename={video.filename}
                duration={video.duration}
                quality={video.quality}
                onClick={() => setSelectedVideo(video)}
              />
            ))}
          </div>
        ) : (
          <EmptyState
            keyword={debouncedKeyword}
            onClear={() => setSearchKeyword("")}
          />
        )}
      </main>

      <footer className="border-t border-border py-12 mt-24">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div>
              <h3 className="font-display font-semibold text-lg mb-1">Anime Edit Browser</h3>
              <p className="text-sm text-muted-foreground">
                Powered by FFmpeg • Built with React
              </p>
            </div>
            <div className="flex gap-6 text-sm text-muted-foreground">
              <a href="#" className="hover:text-foreground transition-colors">Popular</a>
              <a href="#" className="hover:text-foreground transition-colors">Recent</a>
              <a href="#" className="hover:text-foreground transition-colors">Trending</a>
            </div>
          </div>
        </div>
      </footer>

      {selectedVideo && (
        <VideoPlayer
          isOpen={!!selectedVideo}
          onClose={() => setSelectedVideo(null)}
          videoUrl={selectedVideo.url}
          title={selectedVideo.filename.replace(/\.(mp4|mov|webm|mkv)$/i, "")}
          quality={selectedVideo.quality}
          duration={selectedVideo.duration}
        />
      )}
    </div>
  );
}

# GoatBot V2 Command Structure

This document provides the command structure for integrating the Anime Edit Video API with GoatBot V2.

## Command File Structure

Create a file in your GoatBot V2 commands directory (e.g., `scripts/cmds/animeedit.js`):

```javascript
module.exports = {
  config: {
    name: "animeedit",
    aliases: ["ae", "anime"],
    version: "1.0",
    author: "Your Name",
    countDown: 5,
    role: 0,
    shortDescription: {
      en: "Get random anime edit videos"
    },
    longDescription: {
      en: "Fetches random anime edit videos with optional keyword filtering"
    },
    category: "media",
    guide: {
      en: "{pn} [keyword] [count]\n"
        + "Example: {pn} sad 3\n"
        + "Example: {pn} epic\n"
        + "Example: {pn}"
    }
  },

  onStart: async function({ api, event, args }) {
    const axios = require('axios');
    const fs = require('fs-extra');
    const path = require('path');

    try {
      const keyword = args[0] && isNaN(args[0]) ? args[0] : undefined;
      const count = args[1] && !isNaN(args[1]) ? parseInt(args[1]) : 
                    args[0] && !isNaN(args[0]) ? parseInt(args[0]) : 1;

      const apiUrl = 'YOUR_REPLIT_URL/api/anime-edits';
      const params = {};
      if (keyword) params.keyword = keyword;
      if (count) params.count = Math.min(count, 5);

      api.sendMessage("🔍 Searching for anime edits...", event.threadID);

      const response = await axios.get(apiUrl, { params });
      const videos = response.data;

      if (!videos || videos.length === 0) {
        return api.sendMessage("❌ No anime edit videos found!", event.threadID);
      }

      const attachments = [];
      const cacheDir = path.join(__dirname, 'cache');
      await fs.ensureDir(cacheDir);

      for (const video of videos) {
        const videoUrl = `YOUR_REPLIT_URL${video.url}`;
        const videoPath = path.join(cacheDir, `${video.id}.mp4`);

        const videoStream = await axios.get(videoUrl, { 
          responseType: 'stream' 
        });
        
        const writer = fs.createWriteStream(videoPath);
        videoStream.data.pipe(writer);

        await new Promise((resolve, reject) => {
          writer.on('finish', resolve);
          writer.on('error', reject);
        });

        attachments.push(fs.createReadStream(videoPath));
      }

      const message = videos.map(v => 
        `📹 ${v.filename}\n` +
        `⏱️ Duration: ${v.duration}s\n` +
        `📺 Quality: ${v.quality}`
      ).join('\n\n');

      await api.sendMessage({
        body: `✨ Anime Edits Found!\n\n${message}`,
        attachment: attachments
      }, event.threadID);

      for (const video of videos) {
        const videoPath = path.join(cacheDir, `${video.id}.mp4`);
        await fs.remove(videoPath);
      }

    } catch (error) {
      console.error('Anime Edit Error:', error);
      api.sendMessage(
        `❌ Error: ${error.message || 'Failed to fetch anime edits'}`,
        event.threadID
      );
    }
  }
};
```

## Setup Instructions

1. **Deploy Your Replit API**
   - Make sure your Replit app is running
   - Get your Replit URL (e.g., `https://your-app.repl.co`)

2. **Add Videos**
   - Upload your anime edit videos to `/client/public/videos/` directory
   - Supported formats: `.mp4`, `.mov`, `.webm`, `.mkv`
   - Name them with keywords for filtering (e.g., `sad-edit-1.mp4`, `epic-fight.mp4`)

3. **Install Dependencies in GoatBot**
   ```bash
   npm install axios fs-extra
   ```

4. **Update the Command File**
   - Replace `YOUR_REPLIT_URL` with your actual Replit URL
   - Adjust the command config as needed

5. **Place the Command**
   - Save the file as `scripts/cmds/animeedit.js` in your GoatBot V2 directory

## Usage Examples

In your Facebook Messenger group:

```
!animeedit
→ Returns 1 random anime edit

!animeedit 3
→ Returns 3 random anime edits

!animeedit sad
→ Returns 1 anime edit with "sad" in filename

!animeedit epic 2
→ Returns 2 anime edits with "epic" in filename
```

## API Endpoint Reference

**Endpoint:** `GET /api/anime-edits`

**Query Parameters:**
- `keyword` (optional): Filter videos by filename
- `count` (optional): Number of videos to return (1-20, default: 1)

**Response Format:**
```json
[
  {
    "id": "sad-edit-1",
    "url": "/videos/sad-edit-1.mp4",
    "thumbnail": "/thumbnails/sad-edit-1.jpg",
    "duration": 45,
    "quality": "FHD",
    "filename": "sad-edit-1.mp4"
  }
]
```

## Notes

- The API automatically generates thumbnails on first request
- Thumbnails are cached to improve performance
- Maximum 5 videos per request recommended for GoatBot to avoid timeout
- Videos are automatically cleaned from cache after sending

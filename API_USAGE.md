# Anime Edit Video API - Usage Guide

## API Endpoint

**Base URL:** `http://localhost:5000` or your Replit deployment URL

### GET `/api/anime-edits`

Automatically scans `/client/public/videos` for video files and returns video metadata with thumbnails.

#### Query Parameters

| Parameter | Type | Default | Range | Description |
|-----------|------|---------|-------|-------------|
| `keyword` | string | - | - | Filter videos by filename (case-insensitive) |
| `count` | number | 1 | 1-20 | Number of random videos to return |

#### Examples

**Get 1 random video:**
```bash
curl http://localhost:5000/api/anime-edits
```

**Get 5 random videos:**
```bash
curl "http://localhost:5000/api/anime-edits?count=5"
```

**Search for "sad" videos:**
```bash
curl "http://localhost:5000/api/anime-edits?keyword=sad"
```

**Get 3 "epic" videos:**
```bash
curl "http://localhost:5000/api/anime-edits?keyword=epic&count=3"
```

#### Response Format

```json
[
  {
    "id": "epic-anime-fight",
    "url": "/videos/epic-anime-fight.mp4",
    "thumbnail": "/thumbnails/epic-anime-fight.jpg",
    "duration": 45,
    "quality": "FHD",
    "filename": "epic-anime-fight.mp4"
  }
]
```

#### Response Fields

- **id**: Video identifier (filename without extension)
- **url**: Video file path (relative URL)
- **thumbnail**: Thumbnail image path (auto-generated)
- **duration**: Video duration in seconds
- **quality**: Video quality (SD, HD, FHD, 4K)
- **filename**: Original filename

## Adding Videos

1. Place your video files in `/client/public/videos/`
2. Supported formats: `.mp4`, `.mov`, `.webm`, `.mkv`
3. Name files with keywords for easy filtering (e.g., `sad-edit-1.mp4`, `epic-battle.mp4`)

The API will automatically:
- Scan the directory on each request
- Generate thumbnails (saved in `/client/public/thumbnails/`)
- Extract video metadata (duration, resolution)
- Cache thumbnails (won't regenerate if exists)

## Frontend Application

The app includes a beautiful web interface at:
- **URL:** `http://localhost:5000`

Features:
- 🎬 Video grid with thumbnails
- 🔍 Real-time search
- 🎥 Full-featured video player
- 📱 Responsive design
- ✨ Smooth animations

## Testing the API

**1. Add a sample video:**
```bash
# Download a sample video (replace with your own)
curl -o client/public/videos/sample.mp4 \
  https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4
```

**2. Test the API:**
```bash
curl http://localhost:5000/api/anime-edits?count=1
```

**3. Open the web app:**
Navigate to `http://localhost:5000` in your browser

## CORS

The API includes CORS headers for cross-origin requests:
```
Access-Control-Allow-Origin: *
Access-Control-Allow-Methods: GET, OPTIONS
Access-Control-Allow-Headers: Content-Type
```

## Technical Details

**Thumbnail Generation:**
- Uses FFmpeg to extract frame at 50% of video duration
- Format: JPEG
- Saved to `/client/public/thumbnails/`
- Only generated once (cached)

**Video Quality Detection:**
- 2160p+ → 4K
- 1080p → FHD
- 720p → HD
- < 720p → SD

**Performance:**
- First request per video: Slower (generates thumbnail)
- Subsequent requests: Fast (uses cached thumbnail)
- Random selection: Shuffled array

## Error Handling

**No videos found:**
```json
[]
```

**Server error:**
```json
{
  "error": "Internal server error",
  "message": "Error details"
}
```

## Integration Examples

### JavaScript/Fetch
```javascript
const response = await fetch('/api/anime-edits?keyword=epic&count=3');
const videos = await response.json();
console.log(videos);
```

### React/TanStack Query
```javascript
const { data: videos } = useQuery({
  queryKey: ['/api/anime-edits', { keyword: 'sad', count: 5 }]
});
```

### GoatBot V2
See `GOATBOT_COMMAND.md` for full integration guide.

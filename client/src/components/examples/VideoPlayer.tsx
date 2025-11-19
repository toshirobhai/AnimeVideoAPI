import { useState } from 'react';
import VideoPlayer from '../VideoPlayer';
import { Button } from '@/components/ui/button';

export default function VideoPlayerExample() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="p-8">
      <Button onClick={() => setIsOpen(true)} data-testid="button-open-player">
        Open Video Player
      </Button>
      <VideoPlayer
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        videoUrl="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
        title="Sample Anime Edit"
        quality="FHD"
        duration={120}
      />
    </div>
  );
}

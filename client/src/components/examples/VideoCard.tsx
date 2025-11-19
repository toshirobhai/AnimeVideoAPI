import VideoCard from '../VideoCard';

export default function VideoCardExample() {
  return (
    <div className="max-w-sm">
      <VideoCard
        id="epic-anime-fight"
        thumbnail="https://images.unsplash.com/photo-1578632767115-351597cf2477?w=800&h=450&fit=crop"
        filename="epic-anime-fight.mp4"
        duration={45}
        quality="FHD"
        onClick={() => console.log('Video card clicked')}
      />
    </div>
  );
}

import { Play, Clock } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface VideoCardProps {
  id: string;
  thumbnail: string;
  filename: string;
  duration: number;
  quality: string;
  onClick: () => void;
}

export default function VideoCard({
  thumbnail,
  filename,
  duration,
  quality,
  onClick,
}: VideoCardProps) {
  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const displayName = filename.replace(/\.(mp4|mov|webm|mkv)$/i, "");

  return (
    <Card
      className="group relative overflow-hidden cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-xl hover-elevate active-elevate-2 bg-card"
      onClick={onClick}
      data-testid={`card-video-${displayName}`}
    >
      <div className="aspect-video relative overflow-hidden bg-muted">
        <img
          src={thumbnail}
          alt={displayName}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
          data-testid="img-thumbnail"
        />
        
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
        
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="w-16 h-16 rounded-full bg-primary/90 backdrop-blur-sm flex items-center justify-center">
            <Play className="w-8 h-8 text-primary-foreground ml-1" fill="currentColor" />
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-4 z-10">
          <h3 className="font-semibold text-white text-sm md:text-base truncate mb-2" data-testid="text-title">
            {displayName}
          </h3>
          
          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="text-xs backdrop-blur-sm bg-black/50 text-white border-white/20" data-testid="badge-duration">
              <Clock className="w-3 h-3 mr-1" />
              {formatDuration(duration)}
            </Badge>
            <Badge variant="secondary" className="text-xs backdrop-blur-sm bg-primary/80 text-white border-primary/30" data-testid="badge-quality">
              {quality}
            </Badge>
          </div>
        </div>
      </div>
    </Card>
  );
}

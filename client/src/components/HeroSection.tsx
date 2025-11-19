import { Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface HeroSectionProps {
  title: string;
  thumbnail: string;
  quality: string;
  duration: number;
  onPlay: () => void;
}

export default function HeroSection({ title, thumbnail, quality, duration, onPlay }: HeroSectionProps) {
  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <section className="relative h-[70vh] min-h-[500px] w-full overflow-hidden" data-testid="section-hero">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${thumbnail})`,
          filter: 'blur(2px)',
        }}
      />
      
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/20" />
      
      <div className="relative h-full flex items-end">
        <div className="container mx-auto px-6 pb-16 max-w-7xl">
          <div className="max-w-3xl space-y-6">
            <div className="flex gap-3">
              <Badge variant="secondary" className="backdrop-blur-sm bg-primary/80 text-white border-primary/30" data-testid="badge-hero-quality">
                {quality}
              </Badge>
              <Badge variant="secondary" className="backdrop-blur-sm bg-black/50 text-white border-white/20" data-testid="badge-hero-duration">
                {formatDuration(duration)}
              </Badge>
            </div>
            
            <h1 className="font-display font-bold text-5xl md:text-7xl text-white leading-tight" data-testid="text-hero-title">
              {title}
            </h1>
            
            <div className="flex gap-4 pt-4">
              <Button
                size="lg"
                className="gap-2 backdrop-blur-sm bg-primary border-primary-border hover:bg-primary text-primary-foreground"
                onClick={onPlay}
                data-testid="button-hero-play"
              >
                <Play className="w-5 h-5" fill="currentColor" />
                Watch Now
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { Film } from "lucide-react";
import { Button } from "@/components/ui/button";

interface EmptyStateProps {
  keyword?: string;
  onClear?: () => void;
}

export default function EmptyState({ keyword, onClear }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-24 px-6" data-testid="container-empty-state">
      <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mb-6">
        <Film className="w-10 h-10 text-muted-foreground" />
      </div>
      
      <h3 className="text-2xl font-display font-semibold mb-2" data-testid="text-empty-title">
        {keyword ? `No videos found for "${keyword}"` : "No videos available"}
      </h3>
      
      <p className="text-muted-foreground text-center max-w-md mb-6" data-testid="text-empty-description">
        {keyword
          ? "Try a different search term or clear your search to see all available videos."
          : "Upload some videos to the /client/public/videos directory to get started."}
      </p>
      
      {keyword && onClear && (
        <Button onClick={onClear} variant="outline" data-testid="button-clear-filters">
          Clear Search
        </Button>
      )}
    </div>
  );
}

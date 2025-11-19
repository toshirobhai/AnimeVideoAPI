import { Skeleton } from "@/components/ui/skeleton";
import { Card } from "@/components/ui/card";

export default function LoadingSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6" data-testid="container-loading">
      {Array.from({ length: count }).map((_, i) => (
        <Card key={i} className="overflow-hidden" data-testid={`skeleton-card-${i}`}>
          <div className="aspect-video">
            <Skeleton className="w-full h-full" />
          </div>
        </Card>
      ))}
    </div>
  );
}

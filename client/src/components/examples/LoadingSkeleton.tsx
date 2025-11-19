import LoadingSkeleton from '../LoadingSkeleton';

export default function LoadingSkeletonExample() {
  return (
    <div className="p-8">
      <LoadingSkeleton count={8} />
    </div>
  );
}

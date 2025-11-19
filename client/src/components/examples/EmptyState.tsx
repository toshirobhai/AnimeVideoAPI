import EmptyState from '../EmptyState';

export default function EmptyStateExample() {
  return (
    <div className="space-y-8">
      <EmptyState keyword="naruto" onClear={() => console.log('Clear search')} />
    </div>
  );
}

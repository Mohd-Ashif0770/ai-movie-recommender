function MovieCardSkeleton() {
  return (
    <div aria-hidden="true" className="flex gap-5 motion-safe:animate-pulse">
      <div className="w-32 sm:w-36 shrink-0 aspect-[2/3] bg-surface rounded-lg" />
      <div className="flex-1">
        <div className="h-5 w-3/4 bg-surface rounded" />
        <div className="mt-3 h-3 w-1/2 bg-surface rounded" />
        <div className="mt-6 h-3 bg-surface rounded" />
        <div className="mt-3 h-3 w-2/3 bg-surface rounded" />
      </div>
    </div>
  );
}

export default MovieCardSkeleton;

function MovieCardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden animate-pulse"
    >
      <div className="aspect-[2/3] bg-zinc-800" />

      <div className="p-5 space-y-4">
        <div className="h-6 w-3/4 bg-zinc-800 rounded" />

        <div className="h-3 w-1/3 bg-zinc-800 rounded" />

        <div className="flex gap-2">
          <div className="h-6 w-20 bg-zinc-800 rounded-full" />
          <div className="h-6 w-16 bg-zinc-800 rounded-full" />
        </div>

        <div className="h-3 bg-zinc-800 rounded" />
        <div className="h-3 bg-zinc-800 rounded" />
        <div className="h-3 w-2/3 bg-zinc-800 rounded" />
      </div>
    </div>
  );
}

export default MovieCardSkeleton;
function MovieMeta({ movie }) {
  const isRated = movie.voteCount > 0 && Number.isFinite(movie.rating);

  return (
    <p className="flex gap-3 text-sm text-zinc-400">
      <span>{movie.releaseDate?.slice(0, 4) || "Unknown year"}</span>
      <span>{isRated ? `★ ${movie.rating.toFixed(1)}` : "Not rated"}</span>
    </p>
  );
}

export default MovieMeta;

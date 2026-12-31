import { useState } from "react";

function MovieCard({ movie }) {
  const [failedPoster, setFailedPoster] = useState(null);

  const posterUrl = movie.posterPath
    ? `https://image.tmdb.org/t/p/w500${movie.posterPath}`
    : null;

  const year = movie.releaseDate?.slice(0, 4);

  const rating =
    movie.voteCount > 0 && Number.isFinite(movie.rating)
      ? movie.rating.toFixed(1)
      : "Not rated";

  return (
    <article className="group bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden hover:border-violet-500/50 transition-colors">

      {/* Movie poster */}
      <div className="relative aspect-[3/4] overflow-hidden bg-zinc-800">
        {posterUrl && failedPoster !== posterUrl ? (
          <img
            src={posterUrl}
            alt={`${movie.title} poster`}
            loading="lazy"
            onError={() => setFailedPoster(posterUrl)}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-zinc-500">
            Poster unavailable
          </div>
        )}

        {/* Audience rating */}
        <div className="absolute top-3 right-3 bg-black/80 backdrop-blur-sm text-amber-400 rounded-lg px-3 py-1.5 text-sm font-semibold">
          ★ {rating}
        </div>
      </div>

      {/* Movie information */}
      <div className="p-5">

        <div className="flex justify-between *:items-center mb-2">
            <h3 className="text-xl font-bold mb-1">
          {movie.title}
        </h3>

        <p className="text-sm text-zinc-500 mb-3">
          {year || "Unknown release year"}
        </p>

        </div>
        

        {/* Genres */}
        <div className="flex flex-wrap gap-2 mb-4">
          {movie.genres.map((genre) => (
            <span
              key={genre}
              className="text-xs bg-zinc-800 text-zinc-300 px-2.5 py-1 rounded-full"
            >
              {genre}
            </span>
          ))}
        </div>

        {/* Overview */}
        <p className="text-sm text-zinc-400 leading-relaxed line-clamp-3">
          {movie.overview || "Description unavailable."}
        </p>

        {/* Similarity */}
        <div className="mt-5 pt-4 border-t border-zinc-800">
          <div className="flex items-center justify-between">
            <span className="text-sm text-zinc-400">
              Similarity score
            </span>

            <span className="text-violet-400 font-semibold">
              {movie.similarity.toFixed(4)}
            </span>
          </div>

          <div className="mt-3 h-1.5 bg-zinc-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-violet-500 rounded-full"
              style={{
                width: `${movie.similarity * 100}%`,
              }}
            />
          </div>
        </div>
      </div>
    </article>
  );
}

export default MovieCard;
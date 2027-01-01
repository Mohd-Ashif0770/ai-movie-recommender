import { useState } from "react";

function Poster({ movie, className = "" }) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`aspect-[2/3] overflow-hidden rounded-lg bg-surface ${className}`}
    >
      {movie.posterPath && !failed ? (
        <img
          src={`https://image.tmdb.org/t/p/w342${movie.posterPath}`}
          alt={`${movie.title} poster`}
          loading="lazy"
          onError={() => setFailed(true)}
          className="size-full object-cover transition-transform duration-600 ease-out motion-safe:group-hover:scale-103"
        />
      ) : (
        <div className="size-full flex items-center justify-center p-3 text-center text-sm text-zinc-400">
          Poster unavailable
        </div>
      )}
    </div>
  );
}

export default Poster;

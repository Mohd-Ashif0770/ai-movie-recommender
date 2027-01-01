import MovieMeta from "./MovieMeta";
import Poster from "./Poster";

function MovieCard({ movie }) {
  return (
    <article className="group flex gap-5">
      <Poster movie={movie} className="w-32 sm:w-36 shrink-0 self-start" />

      <div className="min-w-0 flex-1">
        <h3 className="text-xl font-medium leading-snug mb-1">{movie.title}</h3>

        <MovieMeta movie={movie} />

        <p className="mt-1 text-sm text-zinc-400">{movie.genres.join(", ")}</p>

        <p className="mt-3 leading-relaxed text-zinc-200 line-clamp-3">
          {movie.overview || "Description unavailable."}
        </p>

        <p className="mt-4 flex justify-between text-sm text-zinc-400">
          Similarity
          <span className="text-white">{movie.similarity.toFixed(4)}</span>
        </p>

        <div className="mt-2 h-1 rounded-full bg-line overflow-hidden">
          <div
            className="h-full bg-accent"
            style={{ width: `${movie.similarity * 100}%` }}
          />
        </div>
      </div>
    </article>
  );
}

export default MovieCard;

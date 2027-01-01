import { useRef, useState } from "react";

import MovieMeta from "./MovieMeta";
import Poster from "./Poster";

function MovieRow({ title, movies }) {
  const listRef = useRef(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const scroll = (direction) => {
    const list = listRef.current;
    list.scrollBy({ left: direction * list.clientWidth * 0.9 });
  };

  const updateEdge = ({ currentTarget: list }) => {
    const start = list.scrollLeft < 2;
    const end = list.scrollLeft + list.clientWidth > list.scrollWidth - 2;
    if (start !== edge.start || end !== edge.end) setEdge({ start, end });
  };

  return (
    <section>
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-2xl md:text-3xl font-medium tracking-tight">
          {title}
        </h2>

        <div className="hidden md:flex gap-2">
          {[
            { label: "back", direction: -1, disabled: edge.start, path: "M15 5l-7 7 7 7" },
            { label: "forward", direction: 1, disabled: edge.end, path: "M9 5l7 7-7 7" },
          ].map(({ label, direction, disabled, path }) => (
            <button
              key={label}
              type="button"
              onClick={() => scroll(direction)}
              disabled={disabled}
              aria-label={`Scroll ${title} ${label}`}
              className="size-11 grid place-items-center rounded-lg border border-line hover:bg-surface active:scale-95 disabled:opacity-35 disabled:pointer-events-none transition"
            >
              <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                <path d={path} />
              </svg>
            </button>
          ))}
        </div>
      </div>

      <ul
        ref={listRef}
        onScroll={updateEdge}
        tabIndex={0}
        aria-label={`${title} movies`}
        className="flex gap-4 md:gap-5 overflow-x-auto snap-x scrollbar-none motion-safe:scroll-smooth"
      >
        {movies.map((movie) => (
          <li key={movie.tmdbId} className="group w-36 md:w-44 shrink-0 snap-start">
            <Poster movie={movie} />
            <h3 className="mt-3 mb-0.5 truncate" title={movie.title}>
              {movie.title}
            </h3>
            <MovieMeta movie={movie} />
          </li>
        ))}
      </ul>
    </section>
  );
}

export default MovieRow;

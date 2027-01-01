import { useEffect, useState } from "react";

import SearchBar from "../components/SearchBar";
import { getMovieRows, getRecommendations } from "../services/api";
import MovieCard from "../components/MovieCard";
import MovieCardSkeleton from "../components/MovieCardSkeleton";
import MovieRow from "../components/MovieRow";

function Home() {
  const [query, setQuery] = useState("");
  const [genre, setGenre] = useState("");
  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [error, setError] = useState("");
  const [rows, setRows] = useState(null); // null while loading
  const [rowsFailed, setRowsFailed] = useState(false);

  useEffect(() => {
    getMovieRows()
      .then(setRows)
      .catch(() => setRowsFailed(true));
  }, []);

  const handleSearch = async (event) => {
    event.preventDefault();

    if (isLoading) return;

    const searchQuery = query.trim();

    if (searchQuery.length < 3) {
      setError("Please enter at least 3 characters.");
      return;
    }

    try {
      setIsLoading(true);
      setError("");
      setMovies([]);
      setHasSearched(true);

      const data = await getRecommendations(searchQuery, genre);

      setMovies(data.movies);
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Something went wrong. Please try again.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  const heroPoster = rows?.[0]?.movies[0]?.posterPath;

  return (
    <div className="relative min-h-screen bg-ground text-white">
      <header className="absolute inset-x-0 top-0 z-10">
        <p className="max-w-7xl mx-auto px-5 md:px-12 py-6 text-2xl font-semibold tracking-tight">
          Kinema
        </p>
      </header>

      <main>
        <div className="relative overflow-hidden">
          {/* The newest trending movie's poster, faded into the page */}
          {heroPoster && (
            <img
              src={`https://image.tmdb.org/t/p/w780${heroPoster}`}
              alt=""
              className="absolute top-0 right-0 h-[calc(100%-4px)] w-full md:w-3/5 object-cover object-[50%_8%] motion-safe:animate-enter"
            />
          )}
          <div className="absolute inset-0 bg-ground/75 md:bg-transparent md:bg-linear-to-r from-ground from-40% via-ground/60 via-60% to-transparent" />
          <div className="absolute inset-x-0 -bottom-px h-1/2 bg-linear-to-t from-ground from-5% to-transparent" />

          <div className="relative max-w-7xl mx-auto px-5 md:px-12">
            <section className="pt-36 pb-14 md:pt-48 md:pb-20">
              <h1 className="max-w-2xl text-5xl md:text-7xl tracking-[-0.04em] leading-[1.02] text-balance motion-safe:animate-enter">
                Find a movie by describing it
              </h1>

              <p className="max-w-lg mt-6 mb-9 text-lg leading-relaxed text-zinc-200 motion-safe:animate-enter [animation-delay:80ms]">
                A mood, a plot, a scene you half remember. Kinema searches by
                meaning, so you never need the title.
              </p>

              <div className="max-w-3xl motion-safe:animate-enter [animation-delay:160ms]">
                <SearchBar
                  query={query}
                  setQuery={setQuery}
                  genre={genre}
                  setGenre={setGenre}
                  onSearch={handleSearch}
                  isLoading={isLoading}
                />

                {error && (
                  <p role="alert" className="mt-4 text-red-300">
                    {error}
                  </p>
                )}
              </div>
            </section>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-5 md:px-12 pb-20 space-y-14">
          <section aria-live="polite" className="empty:hidden">
            {isLoading && (
              <>
                <p className="mb-6 text-zinc-300">Finding the closest matches</p>

                <div className="grid lg:grid-cols-3 gap-8">
                  {Array.from({ length: 3 }, (_, index) => (
                    <MovieCardSkeleton key={index} />
                  ))}
                </div>
              </>
            )}

            {!isLoading && !error && hasSearched && movies.length === 0 && (
              <p className="text-zinc-300">
                No movies matched. Try another genre or describe it differently.
              </p>
            )}

            {!isLoading && movies.length > 0 && (
              <>
                <h2 className="mb-6 text-2xl md:text-3xl font-medium tracking-tight">
                  Closest matches
                </h2>

                <div className="grid lg:grid-cols-3 gap-8">
                  {movies.map((movie) => (
                    <MovieCard key={movie.tmdbId} movie={movie} />
                  ))}
                </div>
              </>
            )}
          </section>

          {rows?.map((row) => (
            <MovieRow key={row.title} title={row.title} movies={row.movies} />
          ))}

          {!rows && !rowsFailed && (
            <div aria-hidden="true" className="flex gap-4 md:gap-5 overflow-hidden motion-safe:animate-pulse">
              {Array.from({ length: 7 }, (_, index) => (
                <div key={index} className="w-36 md:w-44 shrink-0 aspect-[2/3] rounded-lg bg-surface" />
              ))}
            </div>
          )}

          {rowsFailed && (
            <p className="text-zinc-300">
              The movie rows could not be loaded. Refresh the page to try again.
            </p>
          )}
        </div>
      </main>

      <footer className="border-t border-line">
        <p className="max-w-7xl mx-auto px-5 md:px-12 py-8 text-sm text-zinc-400">
          This product uses the TMDB API but is not endorsed or certified by
          TMDB.
        </p>
      </footer>
    </div>
  );
}

export default Home;

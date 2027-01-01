import { useState } from "react";

import SearchBar from "../components/SearchBar";
import { getRecommendations } from "../services/api";
import MovieCard from "../components/MovieCard";
import MovieCardSkeleton from "../components/MovieCardSkeleton";

function Home() {
  const [query, setQuery] = useState("");
  const [genre, setGenre] = useState("");
  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [error, setError] = useState("");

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

  return (
    <main className="min-h-screen bg-zinc-950 text-white px-6 py-16">
      <div className="max-w-5xl mx-auto">
        <section className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-5">
            Find your next favourite movie.
          </h1>

          <p className="text-zinc-400 mb-8">
            Describe what you want to watch and discover movies through semantic
            search.
          </p>

          <SearchBar
            query={query}
            setQuery={setQuery}
            genre={genre}
            setGenre={setGenre}
            onSearch={handleSearch}
            isLoading={isLoading}
          />

          {error && (
            <p role="alert" className="text-red-400 mt-4">
              {error}
            </p>
          )}
        </section>

        <section className="mt-16" aria-live="polite">
          {isLoading && (
            <>
              <p className="text-zinc-400 mb-6">Finding relevant movies...</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {Array.from({ length: 3 }, (_, index) => (
                  <MovieCardSkeleton key={index} />
                ))}
              </div>
            </>
          )}

          {!isLoading && !error && hasSearched && movies.length === 0 && (
            <p className="text-center text-zinc-400">
              No recommendations found.
            </p>
          )}

          {!isLoading && movies.length > 0 && (
            <>
              <h2 className="text-2xl font-semibold mb-6">
                Recommended Movies
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {movies.map((movie) => (
                  <MovieCard key={movie.tmdbId} movie={movie} />
                ))}
              </div>
            </>
          )}
        </section>
      </div>
    </main>
  );
}

export default Home;

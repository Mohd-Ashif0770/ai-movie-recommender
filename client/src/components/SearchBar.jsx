// TMDB's movie genres, spelled as they are stored in the database
const GENRES = [
  "Action", "Adventure", "Animation", "Comedy", "Crime", "Documentary",
  "Drama", "Family", "Fantasy", "History", "Horror", "Music", "Mystery",
  "Romance", "Science Fiction", "TV Movie", "Thriller", "War", "Western",
];

function SearchBar({
  query,
  setQuery,
  genre,
  setGenre,
  onSearch,
  isLoading,
}) {
  return (
    <form
      onSubmit={onSearch}
      className="flex flex-col sm:flex-row gap-3 w-full"
    >
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Describe the movie you want to watch..."
        maxLength={1000}
        aria-label="Movie search query"
        className="flex-1 bg-zinc-900 border border-zinc-700 rounded-xl px-5 py-4 outline-none focus:border-violet-500"
      />

      <select
        value={genre}
        onChange={(e) => setGenre(e.target.value)}
        aria-label="Genre"
        className="bg-zinc-900 border border-zinc-700 rounded-xl px-4 py-4 outline-none focus:border-violet-500"
      >
        <option value="">All genres</option>
        {GENRES.map((name) => (
          <option key={name}>{name}</option>
        ))}
      </select>

      <button
        type="submit"
        disabled={isLoading}
        className="bg-violet-600 hover:bg-violet-700 disabled:opacity-50 rounded-xl px-6 py-4 font-semibold transition-colors"
      >
        {isLoading ? "Searching..." : "Find Movies"}
      </button>
    </form>
  );
}

export default SearchBar;
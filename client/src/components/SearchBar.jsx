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
      className="flex flex-col sm:flex-row gap-2 p-2 rounded-xl border border-line bg-surface/90 has-[input:focus]:border-accent transition-colors"
    >
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="A heist inside someone's dreams"
        maxLength={1000}
        aria-label="Movie search query"
        className="sm:flex-1 min-w-0 h-12 bg-transparent px-4 text-lg placeholder:text-zinc-400 outline-none"
      />

      <select
        value={genre}
        onChange={(e) => setGenre(e.target.value)}
        aria-label="Genre"
        className="genre-select h-12 sm:w-44 bg-surface rounded-lg px-3 text-zinc-200 hover:bg-line transition-colors"
      >
        <option value="">All genres</option>
        {GENRES.map((name) => (
          <option key={name}>{name}</option>
        ))}
      </select>

      <button
        type="submit"
        disabled={isLoading}
        className="h-12 bg-accent text-ground rounded-lg px-6 font-medium hover:brightness-110 hover:-translate-y-px active:translate-y-px active:scale-[.985] disabled:opacity-60 disabled:pointer-events-none transition"
      >
        {isLoading ? "Searching..." : "Find movies"}
      </button>
    </form>
  );
}

export default SearchBar;
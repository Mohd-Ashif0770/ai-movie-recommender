function SearchBar({
  query,
  setQuery,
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
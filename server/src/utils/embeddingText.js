export const buildMovieEmbeddingText = (movie) => {
  const content = [
    movie.overview,
    movie.genres?.length
      ? `Genres: ${movie.genres.join(", ")}`
      : "",
  ]
    .filter(Boolean)
    .join("\n");

  return `title: ${movie.title} | text: ${content}`;
};

export const buildQueryEmbeddingText = (query) => {
  return `task: search result | query: ${query.trim()}`;
};
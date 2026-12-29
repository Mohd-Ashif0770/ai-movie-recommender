export const mapMovieData = (movie, genreMap) => {
  return {
    tmdbId: movie.id,
    title: movie.title,
    overview: movie.overview ?? "",

    genres: (movie.genre_ids ?? [])
      .map((id) => genreMap.get(id))
      .filter(Boolean),

    releaseDate: movie.release_date ?? "",
    rating: movie.vote_average ?? 0,
    voteCount: movie.vote_count ?? 0,
    posterPath: movie.poster_path ?? null,
    originalLanguage: movie.original_language ?? "",
  };
};
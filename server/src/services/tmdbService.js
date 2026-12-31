import tmdbAxios from "../config/tmdbAxios.js";

export const getPopularMovies = async (page = 1) => {
  const response = await tmdbAxios.get("/movie/popular", {
    params: {
      language: "en-US",
      page,
    },
  });

  return response.data;
};

export const getMovieGenres = async () => {
  const response = await tmdbAxios.get("/genre/movie/list", {
    params: {
      language: "en",
    },
  });

  return response.data.genres;
};

export const discoverMoviesByGenre = async (
  genreId,
  page = 1
) => {
  const response = await tmdbAxios.get(
    "/discover/movie",
    {
      params: {
        language: "en-US",
        page,
        with_genres: genreId,
        sort_by: "vote_average.desc",
        "vote_count.gte": 100,
        include_adult: false,
        include_video: false,
      },
    }
  );

  return response.data;
};
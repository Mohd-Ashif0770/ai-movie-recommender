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
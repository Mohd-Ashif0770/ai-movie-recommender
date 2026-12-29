import "dotenv/config";

import {
  getPopularMovies,
  getMovieGenres,
} from "../services/tmdbService.js";

import { mapMovieData } from "../utils/movieMapper.js";
import Movie from "../models/Movie.js";

const testMovieMapper = async () => {
  try {
    const genres = await getMovieGenres();

    const genreMap = new Map(
      genres.map((genre) => [genre.id, genre.name])
    );

    const data = await getPopularMovies(1);

    if (!data.results.length) {
      throw new Error("No movies returned from TMDB");
    }

    const mappedMovie = mapMovieData(
      data.results[0],
      genreMap
    );

    const movie = new Movie(mappedMovie);

    await movie.validate();

    console.log("Transformed movie:");
    console.log(mappedMovie);

    console.log("Movie validation successful");
  } catch (error) {
    console.error("Transformation failed:", error.message);
  }
};

testMovieMapper();
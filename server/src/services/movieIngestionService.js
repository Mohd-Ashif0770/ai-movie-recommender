import Movie from "../models/Movie.js";
import { mapMovieData } from "../utils/movieMapper.js";

export const upsertMovies = async (
  rawMovies,
  genreMap
) => {
  const operations = [];

  for (const rawMovie of rawMovies) {
    const movie = mapMovieData(rawMovie, genreMap);

    await new Movie(movie).validate();

    const now = new Date();

    operations.push({
      updateOne: {
        filter: { tmdbId: movie.tmdbId },

        update: {
          $setOnInsert: {
            ...movie,
            createdAt: now,
            updatedAt: now,
          },
        },

        upsert: true,
        timestamps: false,
      },
    });
  }

  if (!operations.length) {
    return {
      upsertedCount: 0,
      matchedCount: 0,
    };
  }

  return await Movie.bulkWrite(operations);
};
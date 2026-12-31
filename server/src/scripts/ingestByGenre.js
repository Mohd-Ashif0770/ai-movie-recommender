import "dotenv/config";
import mongoose from "mongoose";

import connectDB from "../config/db.js";
import Movie from "../models/Movie.js";

import {
  getMovieGenres,
  discoverMoviesByGenre,
} from "../services/tmdbService.js";

import { upsertMovies } from "../services/movieIngestionService.js";

const ingestByGenre = async () => {
  try {
    await connectDB();
    await Movie.createIndexes();

    const genres = await getMovieGenres();

    const genreMap = new Map(
      genres.map((genre) => [genre.id, genre.name])
    );

    let totalInserted = 0;

    for (const genre of genres) {
      console.log(`Fetching ${genre.name} movies...`);

      const data = await discoverMoviesByGenre(
        genre.id,
        1
      );

      const result = await upsertMovies(
        data.results,
        genreMap
      );

      totalInserted += result.upsertedCount;

      console.log("Inserted:", result.upsertedCount);
      console.log("Existing:", result.matchedCount);
    }

    console.log("New movies:", totalInserted);
    console.log(
      "Total movies:",
      await Movie.countDocuments()
    );

    const distribution = await Movie.aggregate([
      { $unwind: "$genres" },
      {
        $group: {
          _id: "$genres",
          count: { $sum: 1 },
        },
      },
      { $sort: { count: -1 } },
    ]);

    console.table(distribution);
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

ingestByGenre();
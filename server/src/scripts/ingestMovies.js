import "dotenv/config";
import mongoose from "mongoose";

import connectDB from "../config/db.js";
import Movie from "../models/Movie.js";

import {
  getPopularMovies,
  getMovieGenres,
} from "../services/tmdbService.js";

import { mapMovieData } from "../utils/movieMapper.js";

const TOTAL_PAGES = 5;

const ingestMovies = async () => {
  try {
    await connectDB();

    // Ensure the unique tmdbId index exists.
    await Movie.createIndexes();

    const genres = await getMovieGenres();

    const genreMap = new Map(
      genres.map((genre) => [genre.id, genre.name])
    );

    let totalInserted = 0;
    let totalExisting = 0;

    for (let page = 1; page <= TOTAL_PAGES; page++) {
      console.log(`Fetching page ${page}...`);

      const data = await getPopularMovies(page);

      if (!data.results.length) {
        break;
      }

      const operations = [];

      for (const rawMovie of data.results) {
        const movie = mapMovieData(rawMovie, genreMap);

        await new Movie(movie).validate();

        const now = new Date();

        operations.push({
          updateOne: {
            filter: {
              tmdbId: movie.tmdbId,
            },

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

      const result = await Movie.bulkWrite(operations);

      totalInserted += result.upsertedCount;
      totalExisting += result.matchedCount;

      console.log(`Inserted: ${result.upsertedCount}`);
      console.log(`Already exists: ${result.matchedCount}`);

      if (page >= data.total_pages) {
        break;
      }
    }

    const totalMovies = await Movie.countDocuments();

    console.log("\nIngestion completed successfully");
    console.log("New movies:", totalInserted);
    console.log("Existing movies:", totalExisting);
    console.log("Total movies in database:", totalMovies);
  } catch (error) {
    console.error(
      "Ingestion failed:",
      error.response?.data?.status_message || error.message
    );

    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
    console.log("MongoDB disconnected");
  }
};

ingestMovies();
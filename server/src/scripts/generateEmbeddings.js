import "dotenv/config";
import mongoose from "mongoose";

import connectDB from "../config/db.js";
import Movie from "../models/Movie.js";

import { generateEmbedding } from "../services/embeddingService.js";
import { buildMovieEmbeddingText } from "../utils/embeddingText.js";

const LIMIT = Number(process.argv[2] || 100);

const DELAY_MS = Number(
  process.env.EMBEDDING_DELAY_MS || 5000
);

const delay = (ms) =>
  new Promise((resolve) => setTimeout(resolve, ms));

const generateMovieEmbeddings = async () => {
  try {
    if (!Number.isInteger(LIMIT) || LIMIT < 1) {
      throw new Error("Invalid movie limit");
    }

    await connectDB();

    const movies = await Movie.find({
      "embedding.0": { $exists: false },   //embedding.0: Uses MongoDB's dot notation to target the first element (at index 0) of the embedding array.
    })
      .select("title overview genres")
      .limit(LIMIT)
      .lean();

    console.log(`Movies to process: ${movies.length}`);

    let completed = 0;

    for (const movie of movies) {
      const text = buildMovieEmbeddingText(movie);

      const embedding = await generateEmbedding(text);

      await Movie.updateOne(
        {
          _id: movie._id,
          "embedding.0": { $exists: false },
        },
        {
          $set: {
            embedding,
            embeddingModel:
              process.env.GEMINI_EMBEDDING_MODEL,
          },
        },
        // runValidators: true forces Mongoose to check the new data against your Movie schema rules before saving it,
        //  because Mongoose skips validation on update queries by default.
        { runValidators: true } 
      );

      completed++;

      console.log(
        `[${completed}/${movies.length}] ${movie.title} - Embedded`
      );

      if (completed < movies.length) {
        await delay(DELAY_MS);
      }
    }

    console.log("\nEmbedding generation completed");
    console.log("Processed movies:", completed);
  } catch (error) {
    if (error.response?.status === 429) {
      console.error(
        "Rate limit reached. Check your quota and rerun later."
      );
    } else {
      console.error(
        error.response?.data?.error?.message ||
          error.message
      );
    }

    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

generateMovieEmbeddings();
import "dotenv/config";
import mongoose from "mongoose";

import connectDB from "../config/db.js";
import Movie from "../models/Movie.js";

const DIMENSIONS = Number(process.env.EMBEDDING_DIMENSIONS);
const MODEL = process.env.GEMINI_EMBEDDING_MODEL;

const verifyEmbeddings = async () => {
  try {
    await connectDB();

    const movies = await Movie.find()
      .select("title embedding embeddingModel")
      .lean();

    let valid = 0;
    let missing = 0;
    let invalid = 0;

    for (const movie of movies) {
      const vector = movie.embedding;

      if (!vector || vector.length === 0) {
        missing++;
        console.log("Missing:", movie.title);
        continue;
      }

      const isValid =
        Array.isArray(vector) &&
        vector.length === DIMENSIONS &&
        vector.every(Number.isFinite) &&
        vector.some((value) => value !== 0) &&
        movie.embeddingModel === MODEL;

      if (isValid) {
        valid++;
      } else {
        invalid++;
        console.log("Invalid:", movie.title);
      }
    }

    console.table({
      totalMovies: movies.length,
      validEmbeddings: valid,
      missingEmbeddings: missing,
      invalidEmbeddings: invalid,
      expectedDimensions: DIMENSIONS,
    });

    if (movies.length && !missing && !invalid) {
      console.log("All movie embeddings are valid");
    } else {
      process.exitCode = 1;
    }
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

verifyEmbeddings();
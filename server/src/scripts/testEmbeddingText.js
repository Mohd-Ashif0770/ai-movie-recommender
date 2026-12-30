import "dotenv/config";
import mongoose from "mongoose";

import connectDB from "../config/db.js";
import Movie from "../models/Movie.js";

import {
  buildMovieEmbeddingText,
  buildQueryEmbeddingText,
} from "../utils/embeddingText.js";

const testEmbeddingText = async () => {
  try {
    await connectDB();

    const movie = await Movie.findOne().select("title overview genres").lean();

    if (!movie) {
      throw new Error("No movies found");
    }

    console.log("\nMovie text:");
    console.log(buildMovieEmbeddingText(movie));

    console.log("\nQuery text:");
    console.log(
      buildQueryEmbeddingText(
        "Movies about superheroes and alternate universes"
      )
    );
  } catch (error) {
    console.error(error.message);
  } finally {
    await mongoose.disconnect();
  }
};

testEmbeddingText();
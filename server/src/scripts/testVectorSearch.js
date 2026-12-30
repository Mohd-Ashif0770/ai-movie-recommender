import "dotenv/config";
import mongoose from "mongoose";

import connectDB from "../config/db.js";
import { generateEmbedding } from "../services/embeddingService.js";
import { buildQueryEmbeddingText } from "../utils/embeddingText.js";
import { searchMoviesByVector } from "../services/vectorSearchService.js";

const testVectorSearch = async () => {
  try {
    await connectDB();

    const query =
      "Emotional romantic movies with tragic endings";

    const queryText = buildQueryEmbeddingText(query);

    const queryVector = await generateEmbedding(queryText);

    console.log("Query:", query);
    console.log("Vector dimensions:", queryVector.length);

    const movies = await searchMoviesByVector(queryVector);

    console.table(
      movies.map((movie) => ({
        title: movie.title,
        rating: movie.rating,
        similarity: movie.similarity,
      }))
    );
  } catch (error) {
    console.error(
      error.response?.data?.error?.message || error.message
    );
  } finally {
    await mongoose.disconnect();
  }
};

testVectorSearch();
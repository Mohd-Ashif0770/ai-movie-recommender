import "dotenv/config";
import mongoose from "mongoose";
import { performance } from "node:perf_hooks";

import connectDB from "../config/db.js";
import { generateEmbedding } from "../services/embeddingService.js";
import { buildQueryEmbeddingText } from "../utils/embeddingText.js";
import { searchMoviesByVector } from "../services/vectorSearchService.js";

const compareVectorSearch = async () => {
  try {
    await connectDB();

    const query =
      "Superhero movies with alternate universes";

    const queryVector = await generateEmbedding(
      buildQueryEmbeddingText(query)
    );

    // ANN search
    const annStart = performance.now();

    const annResults = await searchMoviesByVector(
      queryVector,
      {
        exact: false,
        numCandidates: 60,
      }
    );

    const annTime = performance.now() - annStart;

    // ENN search
    const ennStart = performance.now();

    const ennResults = await searchMoviesByVector(
      queryVector,
      {
        exact: true,
      }
    );

    const ennTime = performance.now() - ennStart;

    // Calculate recall
    const annIds = new Set(
      annResults.map((movie) => movie.tmdbId)
    );

    const matches = ennResults.filter((movie) =>
      annIds.has(movie.tmdbId)
    ).length;

    const recall = ennResults.length
      ? (matches / ennResults.length) * 100
      : null;

    console.log("ANN Results:");
    console.table(
      annResults.map(({ title, similarity }) => ({
        title,
        similarity,
      }))
    );

    console.log("ENN Results:");
    console.table(
      ennResults.map(({ title, similarity }) => ({
        title,
        similarity,
      }))
    );

    console.log("ANN time:", annTime.toFixed(2), "ms");
    console.log("ENN time:", ennTime.toFixed(2), "ms");

    console.log(
      "Recall:",
      recall === null ? "N/A" : `${recall.toFixed(2)}%`
    );
  } catch (error) {
    console.error(error.message);
  } finally {
    await mongoose.disconnect();
  }
};

compareVectorSearch();
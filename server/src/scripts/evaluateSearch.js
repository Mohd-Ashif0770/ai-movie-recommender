import "dotenv/config";
import mongoose from "mongoose";

import connectDB from "../config/db.js";
import Movie from "../models/Movie.js";
import { generateEmbedding } from "../services/embeddingService.js";
import { searchMoviesByVector } from "../services/vectorSearchService.js";
import { buildQueryEmbeddingText } from "../utils/embeddingText.js";

// The answer key: at most 3 expected movies each, because the search returns 3.
const TESTS = [
  {
    query: "superhero movies with alternate universes",
    expected: [
      "Spider-Man: Across the Spider-Verse",
      "Spider-Man: Into the Spider-Verse",
      "Spider-Man: No Way Home",
    ],
  },
  {
    query: "kids learning magic at a school for wizards",
    expected: [
      "Harry Potter and the Philosopher's Stone",
      "Harry Potter and the Chamber of Secrets",
      "Harry Potter and the Prisoner of Azkaban",
    ],
  },
  {
    query: "a quest to destroy a powerful ring",
    expected: [
      "The Lord of the Rings: The Fellowship of the Ring",
      "The Lord of the Rings: The Two Towers",
      "The Lord of the Rings: The Return of the King",
    ],
  },
  {
    query: "a family that runs a mafia crime empire",
    expected: ["The Godfather", "The Godfather Part II"],
  },
  {
    query: "a detective hunting a serial killer",
    expected: ["Se7en", "The Silence of the Lambs"],
  },
  {
    query: "stealing secrets by entering people's dreams",
    expected: ["Inception"],
  },
  {
    query: "a boy protects his house from burglars at Christmas",
    expected: ["Home Alone"],
  },
  {
    query: "an innocent man sent to prison who never loses hope",
    expected: ["The Shawshank Redemption"],
  },
  {
    query: "a love story on a sinking ship",
    expected: ["Titanic"],
  },
  {
    query: "people trapped in a computer simulation",
    expected: ["The Matrix"],
  },
];

const evaluateSearch = async () => {
  try {
    await connectDB();

    // A misspelled title would look like a bad search result, so stop early.
    const titles = new Set(await Movie.distinct("title"));
    const unknown = TESTS.flatMap((test) => test.expected).filter(
      (title) => !titles.has(title)
    );

    if (unknown.length) {
      throw new Error(`Not in the database: ${unknown.join(", ")}`);
    }

    let found = 0;
    let total = 0;

    for (const { query, expected } of TESTS) {
      const queryVector = await generateEmbedding(
        buildQueryEmbeddingText(query)
      );

      const results = (await searchMoviesByVector(queryVector)).map(
        (movie) => movie.title
      );

      const missed = expected.filter((title) => !results.includes(title));

      found += expected.length - missed.length;
      total += expected.length;

      console.log(
        `\n${expected.length - missed.length}/${expected.length}  ${query}`
      );
      console.log("     got:   ", results.join(" | "));
      if (missed.length) console.log("     missed:", missed.join(" | "));
    }

    console.log(
      `\nScore: ${found}/${total} expected movies found in the top 3 (${Math.round((found / total) * 100)}%)`
    );
  } catch (error) {
    console.error(error.response?.data?.error?.message || error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

evaluateSearch();

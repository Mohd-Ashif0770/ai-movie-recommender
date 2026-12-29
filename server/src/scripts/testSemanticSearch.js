import "dotenv/config";

import { generateEmbedding } from "../services/embeddingService.js";
import { cosineSimilarity } from "../utils/cosineSimilarity.js";

const testSemanticSearch = async () => {
  try {
    const query = "Movies about space exploration and time travel";

    const movies = [
      {
        title: "Interstellar",
        overview: "Astronauts travel through a wormhole in search of a new home for humanity.",
      },
      {
        title: "The Martian",
        overview: "An astronaut must survive alone on Mars until a rescue mission arrives.",
      },
      {
        title: "John Wick",
        overview: "A retired assassin returns to the criminal underworld seeking revenge.",
      },
    ];

    const queryEmbedding = await generateEmbedding(
      `task: search result | query: ${query}`
    );

    const results = [];

    for (const movie of movies) {
      const movieText =
        `title: ${movie.title} | text: ${movie.overview}`;

      const movieEmbedding = await generateEmbedding(movieText);

      const similarity = cosineSimilarity(
        queryEmbedding,
        movieEmbedding
      );

      results.push({
        title: movie.title,
        similarity,
      });
    }

    results.sort((a, b) => b.similarity - a.similarity);

    console.log("Search Query:", query);
    console.table(results);
  } catch (error) {
    console.error(
      error.response?.data?.error?.message || error.message
    );
  }
};

testSemanticSearch();
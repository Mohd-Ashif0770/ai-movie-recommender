import { generateEmbedding } from "../services/embeddingService.js";
import { searchMoviesByVector } from "../services/vectorSearchService.js";
import { buildQueryEmbeddingText } from "../utils/embeddingText.js";

export const getRecommendations = async (req, res) => {
  try {
    const { query, genre } = req.body;

    const queryText = buildQueryEmbeddingText(query);

    const queryVector = await generateEmbedding(queryText);

    const movies = await searchMoviesByVector(queryVector, { genre });

    return res.status(200).json({
      success: true,
      query,
      count: movies.length,
      movies,
    });
  } catch (error) {
    console.error("Recommendation failed:", error.message);

    if (error.response?.status === 429) {
      return res.status(503).json({
        success: false,
        message: "Recommendation service is temporarily busy. Try again later.",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Failed to generate recommendations",
    });
  }
};
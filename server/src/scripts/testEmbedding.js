import "dotenv/config";
import { generateEmbedding } from "../services/embeddingService.js";

const testEmbedding = async () => {
  try {
    const text =
      "title: Beyond Earth | text: Astronauts explore distant planets in search of a new home for humanity.";

    const embedding = await generateEmbedding(text);

    console.log("Embedding generated successfully");
    console.log("Dimensions:", embedding.length);
    console.log("First 10 values:", embedding.slice(0, 100));
    console.log("Vector magnitude:", Math.hypot(...embedding));
  } catch (error) {
    console.error(
      "Embedding failed:",
      error.response?.data?.error?.message || error.message
    );
  }
};

testEmbedding();
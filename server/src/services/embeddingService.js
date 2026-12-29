import geminiAxios from "../config/geminiAxios.js";

const MODEL = process.env.GEMINI_EMBEDDING_MODEL;

const DIMENSIONS = Number(
  process.env.EMBEDDING_DIMENSIONS
);

export const generateEmbedding = async (text) => {
  const response = await geminiAxios.post(
    `/models/${MODEL}:embedContent`,
    {
      content: {
        parts: [
          {
            text: text,
          },
        ],
      },
      outputDimensionality: DIMENSIONS,
    }
  );

  const embedding = response.data.embedding?.values;

  if (
    !Array.isArray(embedding) ||
    embedding.length !== DIMENSIONS ||
    !embedding.every(Number.isFinite)
  ) {
    throw new Error("Invalid embedding received");
  }

  return embedding;
};
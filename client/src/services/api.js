import api from "./axios";

export const getMovieRows = async () => {
  const response = await api.get("/movies");

  return response.data.rows;
};

export const getRecommendations = async (query, genre) => {
  const response = await api.post(
    "/recommendations",
    { query, genre },
    { timeout: 45000 }
  );

  return response.data;
};
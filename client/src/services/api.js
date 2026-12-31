import api from "./axios";

export const checkHealth = async () => {
    const response = await api.get("/health");
    return response.data;
};

export const getRecommendations = async (query) => {
  const response = await api.post(
    "/recommendations",
    { query },
    { timeout: 45000 }
  );

  return response.data;
};
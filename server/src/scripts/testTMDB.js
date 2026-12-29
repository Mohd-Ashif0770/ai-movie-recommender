import "dotenv/config";
import { getPopularMovies } from "../services/tmdbService.js";

const testTMDB = async () => {
  try {
    const data = await getPopularMovies(1);

    console.log("TMDB connected successfully");
    console.log("Movies received:", data.results.length);
    console.log("Total pages:", data.total_pages);

    console.log("First movie:", data.results[0]);
  } catch (error) {
    console.error(
      "TMDB request failed:",
      error.response?.data?.status_message || error.message
    );
  }
};

testTMDB();
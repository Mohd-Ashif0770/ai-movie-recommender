import { getMovieRows } from "../services/movieService.js";

export const getRows = async (req, res) => {
  try {
    const rows = await getMovieRows();

    return res.status(200).json({ success: true, rows });
  } catch (error) {
    console.error("Loading movie rows failed:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to load movies",
    });
  }
};

import express from "express";
import cors from "cors";
import movieRoutes from "./routes/movieRoutes.js";
import recommendationRoutes from "./routes/recommendationRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/movies", movieRoutes);
app.use("/api/recommendations", recommendationRoutes)

app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Movie Recommendation API is running",
  });
});

export default app;
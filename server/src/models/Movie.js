import mongoose from "mongoose";

const movieSchema = new mongoose.Schema(
  {
    tmdbId: {
      type: Number,
      required: true,
      unique: true,
    },

    title: {
      type: String,
      required: true,
      trim: true,
    },

    overview: {
      type: String,
      default: "",
    },

    genres: {
      type: [String],
      default: [],
    },

    releaseDate: {
      type: String,
      default: "",
    },

    rating: {
      type: Number,
      min: 0,
      max: 10,
      default: 0,
    },

    voteCount: {
      type: Number,
      default: 0,
    },

    posterPath: {
      type: String,
      default: null,
    },

    originalLanguage: {
      type: String,
      default: "",
    },

    embedding: {
      type: [Number],
      default: undefined,
    },
    embeddingModel: {
      type: String,
      default: undefined,
    },
  },
  {
    timestamps: true,
  },
);

const Movie = mongoose.model("Movie", movieSchema);

export default Movie;

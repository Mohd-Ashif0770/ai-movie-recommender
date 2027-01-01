import Movie from "../models/Movie.js";

export const searchMoviesByVector = async (
  queryVector,
  { exact = false, numCandidates = 60, genre } = {}
) => {
  const movies = await Movie.aggregate([
    {
      $vectorSearch: {
        index: process.env.VECTOR_INDEX_NAME,
        path: "embedding",
        queryVector: queryVector,
        exact, // true = exact search (ENN), false = approximate search (ANN)
        ...(!exact && { numCandidates }), // MongoDB allows numCandidates only for ANN
        ...(genre && { filter: { genres: genre } }), // pre-filter: runs before the top 3 are picked
        limit: 3,
      },
    },
    {
    //fields to include in the output documents
      $project: { 
        _id: 0,
        tmdbId: 1,
        title: 1,
        overview: 1,
        genres: 1,
        rating: 1,
        voteCount: 1,
        releaseDate: 1,
        posterPath: 1,
        similarity: {
          $meta: "vectorSearchScore",
        },
      },
    },
  ]);

  return movies;
};
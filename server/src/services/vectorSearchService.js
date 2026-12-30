import Movie from "../models/Movie.js";

export const searchMoviesByVector = async (queryVector) => {
  const movies = await Movie.aggregate([
    {
      $vectorSearch: {
        index: process.env.VECTOR_INDEX_NAME,
        path: "embedding",
        queryVector: queryVector,
        exact: false,  //  Enables approximate search (ANN).  Set to true for exact matches (ENN), false for approximate matches.
        numCandidates: 60,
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
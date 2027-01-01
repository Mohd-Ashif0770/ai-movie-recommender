import Movie from "../models/Movie.js";

const ROWS = [
  // shortcut: "Trending" = newest movies with 1000+ ratings, use TMDB's /trending/movie/week if it must be live
  {
    title: "Trending",
    filter: { voteCount: { $gte: 1000 } },
    sort: { releaseDate: -1 },
  },
  { title: "Action", filter: { genres: "Action" }, sort: { voteCount: -1 } },
  { title: "Horror", filter: { genres: "Horror" }, sort: { voteCount: -1 } },
];

export const getMovieRows = async () => {
  return Promise.all(
    ROWS.map(async ({ title, filter, sort }) => ({
      title,
      // Only what a card shows: this leaves out the 768-number embedding
      movies: await Movie.find(filter)
        .select("-_id tmdbId title releaseDate rating voteCount posterPath")
        .sort(sort)
        .limit(12)
        .lean(),
    }))
  );
};

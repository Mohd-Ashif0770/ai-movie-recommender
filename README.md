# Kinema: AI Movie Recommendation System

A learning-focused movie discovery application that recommends movies based on what a person wants to watch, rather than requiring an exact movie title.

For example, a user can type:

> Movies about space exploration, time travel and science.

The application searches its movie collection and returns up to three of the most relevant movies, along with posters, descriptions, genres, ratings and similarity scores.

## Why this project?

Traditional search often depends on matching the exact words in a movie title or description. This project uses **semantic search**, which finds movies with related meanings even when their descriptions use different words.

The goal is to learn how AI embeddings, vectors and vector databases work together in a real application. The project is built with low-cost services and free tiers where available.

## Main features

- Browse Trending, Action and Horror movies as soon as the page opens.
- Search for movies using everyday language.
- Get up to three recommendations ranked by their relevance.
- View movie posters, descriptions, genres, release years and audience ratings.
- See a similarity score for each recommendation.
- Handle loading, empty results and errors.
- Import movies from TMDB and prevent duplicate records.
- Generate and store movie embeddings in advance.

## How it works

There are two separate processes.

### 1. Prepare the movie collection

```text
TMDB movie information
          |
          v
Combine title, description and genres
          |
          v
Gemini transforms the text into a numerical vector
          |
          v
Store movie information and its vector in MongoDB
          |
          v
MongoDB builds a vector search index
```

This process is performed in advance. Existing movie embeddings are reused instead of being recreated for each search.

### 2. Recommend movies

```text
User describes a movie
          |
          v
Gemini generates a vector for the user's query
          |
          v
MongoDB compares it with indexed movie vectors
          |
          v
Return the three most relevant available movies
          |
          v
Display recommendations in the React interface
```

The application does not ask a chatbot to invent recommendations. It retrieves real movies already stored in the database.

## Important concepts, explained simply

| Concept | What it means |
| --- | --- |
| Embedding | A numerical representation of the meaning of text. |
| Vector | An ordered list of numbers. Our embeddings contain 768 numbers. |
| Semantic search | Finding information by meaning, rather than only exact words. |
| Cosine similarity | A mathematical way to compare the direction of two vectors. |
| Vector index | A structure that helps a database find similar vectors efficiently. |
| ANN / ENN | Approximate search for efficiency, or exact search for comparison. |

MongoDB returns a similarity score between 0 and 1 for our cosine index. A higher score indicates greater semantic similarity; it is **not** a probability that the user will enjoy the movie.

## Technology used

| Technology | Purpose |
| --- | --- |
| React + Vite | Build the user interface. |
| Tailwind CSS | Style the interface. |
| Node.js + Express | Build the backend and REST API. |
| MongoDB Atlas + Mongoose | Store movie information and embeddings. |
| MongoDB Atlas Vector Search | Retrieve movies by vector similarity. |
| TMDB API | Supply movie information and poster paths. |
| Gemini Embedding API | Convert movie descriptions and user queries into vectors. |
| Axios | Send HTTP requests. |
| Zod | Validate incoming API requests. |

We use `gemini-embedding-2` with 768 dimensions and cosine similarity for the initial implementation. The movie vectors and query vectors must use the same model and dimension settings.

---

## Getting started (for developers)

### Requirements

- Node.js and npm installed.
- A MongoDB Atlas account and a database user with access to the project cluster.
- A TMDB developer account and API Read Access Token.
- A Gemini API key from Google AI Studio.

Check the current usage limits and data-use terms of these services before importing or embedding a large collection. Do not share API keys or database credentials.

### 1. Install dependencies

Open the project folder in a terminal. Install the backend and frontend dependencies:

```bash
cd server
npm install
```

In a separate terminal, from the project root:

```bash
cd client
npm install
```

### 2. Configure the backend

Copy `server/.env.example` to `server/.env`. Replace the uppercase placeholder values with your own credentials.

```env
PORT=5000
MONGODB_URI=mongodb+srv://YOUR_USER:YOUR_PASSWORD@YOUR_CLUSTER.mongodb.net/test

TMDB_BASE_URL=https://api.themoviedb.org/3
TMDB_ACCESS_TOKEN=YOUR_TMDB_READ_ACCESS_TOKEN

GEMINI_BASE_URL=https://generativelanguage.googleapis.com/v1beta
GEMINI_API_KEY=YOUR_GEMINI_API_KEY
GEMINI_EMBEDDING_MODEL=gemini-embedding-2
EMBEDDING_DIMENSIONS=768
EMBEDDING_DELAY_MS=5000

VECTOR_INDEX_NAME=movie_vector_index
```

The database used during development is `test`, with the collection `movies`. Keep the connection string and the vector index pointed at the same database and collection. If your database has a different name, use that name instead.

### 3. Configure the frontend

Create `client/.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

### 4. Import and prepare movie data

If the database already contains movies with valid embeddings, skip the ingestion steps.

From the `server` folder:

```bash
npm run ingest
```

To expand the collection by genre, if the genre ingestion script has been configured:

```bash
npm run ingest:genres
```

Generate missing embeddings:

```bash
npm run embed -- 100
```

Repeat within your API quota until all movies are embedded. The script skips movies that already have vectors and saves progress after each movie.

Verify the stored vectors:

```bash
node src/scripts/verifyEmbeddings.js
```

There should be no missing or invalid embeddings.

### 5. Create the vector index

In MongoDB Atlas, open **Search & Vector Search** and create a Vector Search index for the collection `test.movies` (or your actual database namespace).

Name it `movie_vector_index` and use the following definition:

```json
{
  "fields": [
    {
      "type": "vector",
      "path": "embedding",
      "numDimensions": 768,
      "similarity": "cosine"
    }
  ]
}
```

The genre dropdown needs this second object in the `fields` array:

```json
{
  "type": "filter",
  "path": "genres"
}
```

Wait for the index status to become **Ready**. If the existing index is already configured correctly, there is no need to create it again.

### 6. Run the application

In the `server` terminal:

```bash
npm run dev
```

In the `client` terminal:

```bash
npm run dev
```

Open the frontend URL shown in the terminal, usually [http://localhost:5173](http://localhost:5173).

The backend health check is available at [http://localhost:5000/api/health](http://localhost:5000/api/health).

## API overview

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/health` | Check whether the backend is running. |
| GET | `/api/movies` | Get the Trending, Action and Horror rows for the home page. |
| POST | `/api/recommendations` | Find movies matching a natural-language query. |

Example recommendation request:

```json
{
  "query": "Superhero movies with alternate universes"
}
```

Add an optional `"genre": "Comedy"` to search only movies of that genre.

Invalid requests are rejected by Zod before reaching the embedding API. The endpoint can return fewer than three movies when fewer eligible movies are indexed.

## Measure search quality

From the `server` folder:

```bash
npm run evaluate
```

This runs 10 searches with known right answers and counts how many of the expected movies appear in the top 3. Run it before and after changing the search to see whether the results improved. Each run makes 10 Gemini calls.

## Project folder structure

```text
ai-movie-recommender/
├── client/
│   └── src/
│       ├── components/     # Search bar, movie rows and cards
│       ├── pages/          # Home page
│       └── services/       # Axios instance and API calls
├── server/
│   └── src/
│       ├── config/         # MongoDB and external API clients
│       ├── controllers/    # Recommendation request logic
│       ├── middlewares/    # Request validation
│       ├── models/         # Movie database schema
│       ├── routes/         # API endpoints
│       ├── scripts/        # Ingestion, embeddings and testing
│       ├── services/       # TMDB, embeddings and vector search
│       ├── utils/          # Text formatting and movie mapping
│       └── validators/     # Zod schemas
└── README.md
```

## Development roadmap

- [x] Phase 1 — Project setup and database connection.
- [x] Phase 2 — TMDB integration and movie ingestion.
- [x] Phase 3 — Embedding generation and verification.
- [x] Phase 4 — MongoDB Vector Search and similarity experiments.
- [x] Phase 5 — Recommendation API with request validation.
- [x] Phase 6 — React search interface and movie cards.

## Limitations and future plans

The system can only recommend movies that exist in the indexed collection. A wider and more varied collection improves the choices available. Semantic search also does not guarantee that every requested plot detail is present in the returned movies.

Future improvements include dynamically retrieved filters, more diverse movie data, recommendation quality testing and hybrid search. Before a public deployment, add suitable request rate limiting and other production safeguards to protect API quotas.

## Acknowledgements

Created as a hands-on learning project to understand AI-powered semantic recommendations from the ground up.

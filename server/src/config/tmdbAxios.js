import axios from "axios";
import "dotenv/config";

const tmdbAxios = axios.create({
  baseURL: process.env.TMDB_BASE_URL,

  headers: {
    Authorization: `Bearer ${process.env.TMDB_ACCESS_TOKEN}`,
    Accept: "application/json",
  },

  timeout: 15000,
});

export default tmdbAxios;
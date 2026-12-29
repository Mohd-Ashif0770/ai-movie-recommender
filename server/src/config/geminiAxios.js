import axios from "axios";

const geminiAxios = axios.create({
  baseURL: process.env.GEMINI_BASE_URL,

  headers: {
    "x-goog-api-key": process.env.GEMINI_API_KEY,
    "Content-Type": "application/json",
  },

  timeout: 30000,
});

export default geminiAxios;
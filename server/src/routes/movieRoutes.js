import express from "express";

import { getRows } from "../controllers/movieController.js";

const router = express.Router();

router.get("/", getRows);

export default router;

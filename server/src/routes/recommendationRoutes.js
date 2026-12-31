import express from "express";

import { getRecommendations } from "../controllers/recommendationController.js";
import { validate } from "../middlewares/validate.js";
import { recommendationSchema } from "../validators/recommendationValidator.js";

const router = express.Router();

router.post("/", validate(recommendationSchema), getRecommendations);

export default router;
import express from "express";
import { verifyToken } from "../middleware/verifyToken.js";
import { createRecipe } from "../controllers/recipeController.js";

const router = express.Router();

router.post("/create", verifyToken, createRecipe);

export default router;

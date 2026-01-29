import express from "express";
import { verifyToken } from "../middleware/verifyToken.js";
import { createRecipe, deleteRecipe, getAllRecipes, getRecipeById, updateRecipe } from "../controllers/recipeController.js";

const router = express.Router();

router.post("/create", verifyToken, createRecipe);

router.put("/edit/:id", verifyToken, updateRecipe);
router.delete("/delete/:id", verifyToken, deleteRecipe);
router.get("/get", getAllRecipes);
router.get("/get/:id", getRecipeById);

export default router;

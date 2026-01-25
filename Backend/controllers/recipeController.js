import Recipe from "../models/recipeModel.js";

// Create a new recipe
export const createRecipe = async (req, res) => {
  const {
    strMeal,
    strCategory,
    strArea,
    strInstructions,
    strMealThumb,
    strYoutube,
    strIngredients,
    strTags,
    strSource,
  } = req.body;

  try {
    const newRecipe = await Recipe.create({
      strMeal,
      strCategory,
      strArea,
      strInstructions,
      strMealThumb,
      strYoutube,
      strIngredients,
      strTags,
      strSource,
    });

    const recipeResponse = {
      _id: newRecipe._id,
      strMeal: newRecipe.strMeal,
      strCategory: newRecipe.strCategory,
      strArea: newRecipe.strArea,
      strInstructions: newRecipe.strInstructions,
      strMealThumb: newRecipe.strMealThumb,
      strYoutube: newRecipe.strYoutube,
      strIngredients: newRecipe.strIngredients,
      strTags: newRecipe.strTags,
      strSource: newRecipe.strSource,
    };

    res.status(201).json({
      success: true,
      message: "New recipe created successfully",
      data: recipeResponse,
    });
  } catch (error) {
    console.log("Error creating recipe:", error);
    res.status(500).json({
      success: false,
      message: "Server error while creating recipe",
      error: error.message,
    });
  }
};
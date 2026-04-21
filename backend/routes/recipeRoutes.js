const express = require("express");
const router = express.Router();
const Recipe = require("../models/Recipe");

// Add Recipe
router.post("/add", async (req, res) => {
  try {
    const recipe = new Recipe(req.body);
    await recipe.save();
    res.json({ message: "Recipe added successfully!" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get All Recipes
router.get("/all", async (req, res) => {
  const recipes = await Recipe.find();
  res.json(recipes);
});

// Search Recipes by Ingredients
router.post("/search", async (req, res) => {
    const userIngredients = req.body.ingredients.map(item =>
        item.toLowerCase().trim()
    );
    
    const recipes = await Recipe.find();
    
    const results = recipes.map(recipe => {
        const recipeIngredients = recipe.ingredients.map(item =>
            item.toLowerCase()
        );
        
        const matched = recipeIngredients.filter(item =>
            userIngredients.includes(item)
        );

        const missing = recipeIngredients.filter(item =>
            !userIngredients.includes(item)
        );
        
        const matchPercentage =
        (matched.length / recipeIngredients.length) * 100;
        
        return {
          name: recipe.name,
          ingredients: recipe.ingredients,
          steps: recipe.steps,
          category: recipe.category || "Veg",
          matchPercentage,
          missingIngredients: missing  // ✅ paste exactly here
      };
    });
    
    res.json(
        results.sort((a, b) => b.matchPercentage - a.matchPercentage)
    );
});

module.exports = router;
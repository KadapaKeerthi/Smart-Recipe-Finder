const mongoose = require("mongoose");

// This is the structure of a recipe
const recipeSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  ingredients: {
    type: [String],
    required: true
  },
  steps: {
    type: String,
    required: true
  }
});

// Create Recipe model
module.exports = mongoose.model("Recipe", recipeSchema);

import { useState } from "react";
import axios from "axios";

function AddRecipe() {
  const [name, setName] = useState("");
  const [ingredients, setIngredients] = useState("");
  const [steps, setSteps] = useState("");

  const submit = async () => {
    await axios.post("http://localhost:5000/api/recipes/add", {
      name,
      ingredients: ingredients.split(","),
      steps,
      createdBy: "Community User"
    });

    alert("Recipe Saved! 🎉");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Add Recipe</h2>
      <input placeholder="Recipe name" onChange={(e) => setName(e.target.value)} /><br />
      <input placeholder="Ingredients (comma separated)" onChange={(e) => setIngredients(e.target.value)} /><br />
      <textarea placeholder="Cooking steps" onChange={(e) => setSteps(e.target.value)} /><br />
      <button onClick={submit}>Save Recipe</button>
    </div>
  );
}

export default AddRecipe;

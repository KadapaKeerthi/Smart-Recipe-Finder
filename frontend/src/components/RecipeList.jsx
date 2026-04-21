import { useState, useEffect } from "react";
import axios from "axios";

function RecipeList() {
  const [recipes, setRecipes] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/recipes/all").then(res => {
      setRecipes(res.data);
    });
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>All Recipes</h2>

      {recipes.map((r, i) => (
        <div key={i} style={{ border: "1px solid black", margin: "10px", padding: "10px" }}>
          <h3>{r.name}</h3>
          <p>Ingredients: {r.ingredients.join(", ")}</p>
          <p>Steps: {r.steps}</p>
          <p>By: {r.createdBy || "Anonymous Cook 👩‍🍳"}</p>
        </div>
      ))}
    </div>
  );
}

export default RecipeList;

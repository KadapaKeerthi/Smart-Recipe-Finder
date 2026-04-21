import { useState } from "react";
import axios from "axios";

function SearchRecipe() {
  const [ingredients, setIngredients] = useState("");
  const [results, setResults] = useState([]);
  const [filter, setFilter] = useState("all");

  const search = async () => {
    try {
      const res = await axios.post("http://localhost:5000/api/recipes/search", {
        ingredients: ingredients.split(",")
      });
      setResults(res.data);
    } catch (err) {
      alert("Search failed 😢");
      console.log(err);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Find Recipes</h2>
      <p>Enter ingredients separated by commas</p>

      {/* Filter dropdown */}
      <select
        style={{ padding: 8, marginBottom: 10 }}
        onChange={(e) => setFilter(e.target.value)}
      >
        <option value="all">All</option>
        <option value="veg">Veg Only</option>
        <option value="non-veg">Non-Veg Only</option>
      </select>
      <br />

      {/* Ingredient input */}
      <input
        style={{ padding: 8, width: 300, marginRight: 8 }}
        placeholder="Ingredients (e.g., tomato, cheese)"
        onChange={(e) => setIngredients(e.target.value)}
      />

      {/* Search button */}
      <button onClick={search}>Search</button>

      {/* Results display */}
      <div style={{ marginTop: 20 }}>
        {results
          .filter(r => {
            if (filter === "veg") return r.category?.toLowerCase() === "veg";
            if (filter === "non-veg") return r.category?.toLowerCase() === "non-veg";
            return true;
          })
          .map((r, i) => (
            <div key={i} className="bg-gray-100 text-black p-4 m-3 rounded-2xl shadow-md border border-gray-200">
              <h3>{r.name}</h3>
              <p>Match: {r.matchPercentage.toFixed(0)}%</p>
              <p>Ingredients: {r.ingredients.join(", ")}</p>
              <p>Steps: {r.steps}</p>
              <p>Category: {r.category}</p>
            </div>
          ))
        }
      </div>
    </div>
  );
}

export default SearchRecipe;

import { useNavigate } from "react-router-dom";

function Home() {
  const nav = useNavigate();

  const logout = () => {
    localStorage.removeItem("token"); // remove login ticket
    nav("/login");
  };

  return (
    <div style={{ padding: 20 }}>
      {/* Top bar */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h2>🥘 RecipeFinder</h2>
        <button onClick={logout}>Logout</button>
      </div>

      {/* Main buttons */}
      <div style={{ textAlign: "center", marginTop: 50 }}>
        <h1>Welcome, Keerthi 👩‍🍳</h1>
        <p>Tell me what you have, and I’ll tell you what you can cook!</p>

        <div style={{ marginTop: 20 }}>
          <button onClick={() => nav("/search")}>🔍 Search by Ingredients</button>
          <button onClick={() => nav("/add")}>➕ Add Your Recipe</button>
          <button onClick={() => nav("/browse")}>📚 Browse Recipes</button>
        </div>
      </div>
    </div>
  );
}

export default Home;

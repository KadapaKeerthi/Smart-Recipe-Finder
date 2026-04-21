import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./components/Login";
import Signup from "./components/Signup";
import AddRecipe from "./components/AddRecipe";
import SearchRecipe from "./components/SearchRecipe";
import RecipeList from "./components/RecipeList";

function Protected({ children }) {
  return localStorage.getItem("token") ? children : <Navigate to="/login" />;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/home" element={<Protected><Home /></Protected>} />
        <Route path="/add" element={<Protected><AddRecipe /></Protected>} />
        <Route path="/search" element={<Protected><SearchRecipe /></Protected>} />
        <Route path="/browse" element={<Protected><RecipeList /></Protected>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

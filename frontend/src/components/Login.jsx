import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const nav = useNavigate();

  const submit = async () => {
  try {
    const res = await axios.post("http://localhost:5000/api/auth/login", { email, password });
    localStorage.setItem("token", res.data.token);
    alert("Welcome! 🥳");
        nav("/home");  // ✅ Correct redirect
    }catch {
        alert("Login failed 😢");
    }
  };

  return (
  <div className="flex justify-center items-center h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white">
    <div className="bg-gray-800 p-6 rounded-2xl shadow-lg w-80">
      <h2 className="text-2xl font-semibold text-center mb-3">RecipeFinder 🍲</h2>

      <input
        className="w-full p-2 my-2 rounded-lg bg-gray-700 outline-none"
        placeholder="Enter Email"
        onChange={e => setEmail(e.target.value)}
      />

      <input
        className="w-full p-2 my-2 rounded-lg bg-gray-700 outline-none"
        type="password"
        placeholder="Enter Password"
        onChange={e => setPassword(e.target.value)}
      />

      <button
        className="w-full bg-white text-black font-medium p-2 mt-3 rounded-xl hover:opacity-80"
        onClick={submit}
      >
        Login
      </button>

      <p className="text-center text-sm mt-4">New here?</p>
      <button
        className="w-full border border-white p-2 mt-2 rounded-xl hover:bg-white hover:text-black"
        onClick={() => nav("/signup")}
      >
        Sign Up
      </button>
    </div>
  </div>
);


}

export default Login;

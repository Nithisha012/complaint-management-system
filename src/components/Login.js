import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    if (email === "admin@gmail.com") navigate("/admin");
    else navigate("/dashboard");
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500">
      <div className="bg-white p-8 rounded-2xl shadow-2xl w-80 text-center">
        <h2 className="text-3xl font-bold mb-4 text-purple-600">Login</h2>

        <input
          className="border p-2 w-full rounded mb-4 focus:outline-none focus:ring-2 focus:ring-purple-400"
          placeholder="Enter Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <button
          onClick={handleLogin}
          className="bg-purple-600 text-white px-4 py-2 rounded w-full hover:bg-purple-700 transition"
        >
          Login
        </button>
      </div>
    </div>
  );
}
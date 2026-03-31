import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", {
        email,
        password,
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.user.role);

      // 🔥 ROLE BASED NAVIGATION
      if (res.data.user.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/home");
      }

    } catch (err) {
      alert("Login failed");
    }
  };

  return (
    <div
      className="h-screen w-full flex items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://wallpapercave.com/wp/wp4056410.jpg')",
      }}
    >
      <div className="absolute inset-0 bg-black/70"></div>

      <div className="relative bg-black/80 backdrop-blur-md p-10 rounded-xl w-96 shadow-2xl border border-red-600">
        <h1 className="text-3xl text-red-500 font-bold text-center mb-6">
          KoreanFlix 🇰🇷
        </h1>

        <p className="text-gray-300 text-center mb-6 text-sm">
          Dive into your favorite K-Dramas 💕
        </p>

        <input
          type="email"
          placeholder="Enter Email"
          className="w-full p-3 mb-4 bg-gray-800 text-white rounded focus:outline-none focus:ring-2 focus:ring-red-500"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Enter Password"
          className="w-full p-3 mb-6 bg-gray-800 text-white rounded focus:outline-none focus:ring-2 focus:ring-red-500"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={handleLogin}
          className="w-full bg-red-600 hover:bg-red-700 text-white p-3 rounded font-semibold transition duration-300"
        >
          Login
        </button>
        <p className="text-gray-400 text-center mt-4 text-sm">
  New here?{" "}
  <span
    className="text-red-400 cursor-pointer"
    onClick={() => navigate("/signup")}
  >
    Sign Up
  </span>
</p>
      </div>
    </div>
  );
};

export default Login;
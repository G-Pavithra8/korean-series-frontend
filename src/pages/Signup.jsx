import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const handleSignup = async () => {
    try {
      await axios.post("http://localhost:5000/api/auth/signup", form);
      alert("Signup successful 💖");
      navigate("/");
    } catch (err) {
      alert("Signup failed");
    }
  };

  return (
    <div
      className="h-screen flex items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://wallpapercave.com/wp/wp4056410.jpg')",
      }}
    >
      <div className="absolute inset-0 bg-black/70"></div>

      <div className="relative bg-black/80 p-10 rounded-xl w-96 border border-red-600 shadow-2xl">
        <h1 className="text-3xl text-red-500 text-center mb-6">
          KoreanFlix 💖
        </h1>

        <input
          placeholder="Name"
          className="w-full p-3 mb-3 bg-gray-800 text-white rounded"
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          placeholder="Email"
          className="w-full p-3 mb-3 bg-gray-800 text-white rounded"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full p-3 mb-5 bg-gray-800 text-white rounded"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        <button
          onClick={handleSignup}
          className="w-full bg-red-600 hover:bg-red-700 p-3 rounded font-semibold"
        >
          Sign Up
        </button>

        <p className="text-gray-400 text-center mt-4 text-sm">
          Already have account?{" "}
          <span
            className="text-red-400 cursor-pointer"
            onClick={() => navigate("/")}
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
};

export default Signup;
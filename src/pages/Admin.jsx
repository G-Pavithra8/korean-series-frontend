import { useState, useEffect } from "react";
import axios from "axios";

const Admin = () => {
  const [series, setSeries] = useState([]);
  const [form, setForm] = useState({
    title: "",
    description: "",
    image: "",
    trailer: "",
    category: "",
  });

  const token = localStorage.getItem("token");

  // Fetch series
  const fetchSeries = async () => {
    const res = await axios.get("http://localhost:5000/api/series");
    setSeries(res.data);
  };

  useEffect(() => {
    fetchSeries();
  }, []);

  // Add series
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:5000/api/series", form, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert("Series Added 🎬");
      fetchSeries();
    } catch (err) {
      alert("Only admin can add!");
    }
  };

  // Delete series
  const deleteSeries = async (id) => {
    await axios.delete(`http://localhost:5000/api/series/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    fetchSeries();
  };

  return (
    <div className="min-h-screen bg-black text-white p-6">
      <h1 className="text-3xl font-bold text-red-500 mb-6">
        Admin Dashboard 
      </h1>

      {/* FORM */}
      <form
        onSubmit={handleSubmit}
        className="bg-zinc-900 p-6 rounded-lg mb-8 grid gap-4"
      >
        <input
          placeholder="Title"
          className="p-2 bg-gray-800 rounded"
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />

        <input
          placeholder="Description"
          className="p-2 bg-gray-800 rounded"
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />

        <input
          placeholder="Image URL"
          className="p-2 bg-gray-800 rounded"
          onChange={(e) => setForm({ ...form, image: e.target.value })}
        />

        <input
          placeholder="Trailer URL"
          className="p-2 bg-gray-800 rounded"
          onChange={(e) => setForm({ ...form, trailer: e.target.value })}
        />

        <input
          placeholder="Category"
          className="p-2 bg-gray-800 rounded"
          onChange={(e) => setForm({ ...form, category: e.target.value })}
        />

        <button className="bg-red-600 hover:bg-red-700 p-2 rounded">
          Add Series
        </button>
      </form>

      {/* SERIES LIST */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {series.map((item) => (
          <div
            key={item._id}
            className="bg-zinc-800 p-3 rounded hover:scale-105 transition"
          >
            <img
              src={item.image}
              alt=""
              className="h-40 w-full object-cover rounded"
            />

            <h2 className="mt-2 font-semibold">{item.title}</h2>

            <button
              onClick={() => deleteSeries(item._id)}
              className="bg-red-500 mt-2 w-full p-1 rounded"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Admin;
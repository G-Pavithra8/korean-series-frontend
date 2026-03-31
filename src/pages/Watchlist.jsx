import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const Watchlist = () => {
  const [watchlist, setWatchlist] = useState([]);
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const fetchWatchlist = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/watchlist",
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setWatchlist(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchWatchlist();
  }, []);

  // ❌ REMOVE FROM WATCHLIST
  const removeFromWatchlist = async (id) => {
    try {
      await axios.delete(
        `http://localhost:5000/api/watchlist/${id}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      fetchWatchlist(); // refresh
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="bg-black min-h-screen text-white flex flex-col">

      <Navbar />

      <div className="flex-grow p-6">
        <h1 className="text-3xl text-red-500 mb-6">
          My Watchlist ❤️
        </h1>

        {watchlist.length === 0 ? (
          <p className="text-gray-400">
            No series added yet 😢
          </p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-5">
            {watchlist.map((item) => (
              <div
                key={item._id}
                className="relative group cursor-pointer"
              >

                {/* ❤️ REMOVE BUTTON */}
                <div
                  onClick={(e) => {
                    e.stopPropagation();
                    removeFromWatchlist(item.series._id);
                  }}
                  className="absolute top-2 right-2 text-2xl z-10 cursor-pointer"
                >
                  ❤️
                </div>

                <img
                  src={item.series?.image}
                  alt=""
                  onClick={() =>
                    navigate(`/series/${item.series._id}`, {
                      state: item.series,
                    })
                  }
                  className="h-60 w-full object-cover rounded-lg group-hover:scale-105 transition"
                />

                <h3 className="text-sm mt-2">
                  {item.series?.title}
                </h3>
              </div>
            ))}
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default Watchlist;
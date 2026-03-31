import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const Home = () => {
  const [series, setSeries] = useState([]);
  const [watchlist, setWatchlist] = useState([]);

  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const fetchSeries = async () => {
    const res = await axios.get("http://localhost:5000/api/series");
    setSeries(res.data);
  };

  const fetchWatchlist = async () => {
    const res = await axios.get("http://localhost:5000/api/watchlist", {
      headers: { Authorization: `Bearer ${token}` },
    });
    setWatchlist(res.data);
  };

  useEffect(() => {
    fetchSeries();
    fetchWatchlist();
  }, []);

  // ❤️ TOGGLE WATCHLIST
  const toggleWatchlist = async (id) => {
    try {
      await axios.post(
        "http://localhost:5000/api/watchlist",
        { seriesId: id },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      fetchWatchlist();
    } catch (err) {
      console.log(err);
    }
  };

  const isInWatchlist = (id) => {
    return watchlist.some((item) => item.series._id === id);
  };

  return (
    <div className="bg-black min-h-screen text-white flex flex-col">

      {/* 🔥 NAVBAR */}
      <Navbar />

      {/* 🔥 MAIN CONTENT */}
      <div className="flex-grow p-5">


        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-5">
          {series.map((item) => (
            <div
              key={item._id}
              className="relative group cursor-pointer"
            >

              {/* ❤️ HEART */}
              <div
                onClick={(e) => {
                  e.stopPropagation();
                  toggleWatchlist(item._id);
                }}
                className="absolute top-2 right-2 z-10 text-2xl"
              >
                {isInWatchlist(item._id) ? "❤️" : "🤍"}
              </div>

              {/* IMAGE */}
              <img
                src={item.image}
                alt=""
                onClick={() =>
                  navigate(`/series/${item._id}`, { state: item })
                }
                className="h-60 w-full object-cover rounded-lg transition duration-300 group-hover:scale-105"
              />

              {/* TITLE */}
              <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black to-transparent p-2 rounded-b-lg">
                <h3 className="text-sm font-semibold">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* 🔥 FOOTER */}
      <Footer />

    </div>
  );
};

export default Home;
import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";

const SeriesDetails = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const [play, setPlay] = useState(false);

  if (!state) {
    return <div className="text-white p-5">No Data</div>;
  }

  return (
    <div className="bg-black text-white min-h-screen flex flex-col">

      {/* 🔙 BACK BUTTON */}
      <button
        onClick={() => navigate("/home")}
        className="m-5 w-fit bg-red-600 px-4 py-2 rounded"
      >
        ⬅ Back
      </button>

      {/* 🎬 MAIN CONTENT */}
      <div className="flex flex-col md:flex-row items-center justify-center gap-10 p-6">

        {/* 📸 LEFT IMAGE */}
        <img
          src={state.image}
          alt=""
          className="w-[280px] md:w-[350px] h-[400px] object-cover rounded-lg shadow-lg"
        />

        {/* 📝 RIGHT CONTENT */}
        <div className="max-w-lg">

          <h1 className="text-4xl font-bold mb-4 text-red-500">
            {state.title}
          </h1>

          <p className="text-gray-300 mb-6 text-lg">
            {state.description}
          </p>

          <p className="text-sm text-gray-400 mb-4">
            Category: {state.category}
          </p>

          <button
            onClick={() => setPlay(true)}
            className="bg-red-600 px-6 py-3 rounded text-lg hover:bg-red-700 transition"
          >
            ▶ Play Trailer
          </button>
        </div>
      </div>

      {/* 🎥 TRAILER MODAL */}
      {play && (
        <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-50">

          <button
            onClick={() => setPlay(false)}
            className="absolute top-5 right-5 text-white text-2xl"
          >
            ✖
          </button>

          <iframe
            className="w-[90%] md:w-[800px] h-[400px] rounded-lg"
            src={state.trailer + "?autoplay=1"}
            title="Trailer"
            allow="autoplay; encrypted-media"
            allowFullScreen
          ></iframe>
        </div>
      )}
    </div>
  );
};

export default SeriesDetails;
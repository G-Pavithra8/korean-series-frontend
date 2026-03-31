import { useNavigate } from "react-router-dom";

const Navbar = ({ search, setSearch }) => {
  const navigate = useNavigate();

  return (
   <div className="w-full bg-black/90 backdrop-blur-md px-6 py-4 flex justify-between items-center shadow-lg sticky top-0 z-50">
      <h1
        onClick={() => navigate("/home")}
        className="text-2xl font-bold text-red-500 cursor-pointer"
      >
        KoreanFlix 🎬
      </h1>

      {/* 🔍 SEARCH */}
      <input
        type="text"
        placeholder="Search K-Drama..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="p-2 w-64 bg-gray-800 text-white rounded focus:outline-none"
      />

      {/* MENU */}
      <div className="flex gap-3">

        <button
          onClick={() => navigate("/watchlist")}
          className="bg-pink-600 px-4 py-2 rounded"
        >
           Wishlist
        </button>

        <button
          onClick={() => {
            localStorage.clear();
            navigate("/");
          }}
          className="bg-red-600 px-4 py-2 rounded"
        >
          Logout
        </button>

      </div>
    </div>
  );
};

export default Navbar;
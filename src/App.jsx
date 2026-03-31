import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Admin from "./pages/Admin";
import Home from "./pages/Home";
import Signup from "./pages/Signup";
import SeriesDetails from "./pages/SeriesDetails";
import Watchlist from "./pages/Watchlist";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/home" element={<Home />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/series/:id" element={<SeriesDetails />} />
        <Route path="/watchlist" element={<Watchlist />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
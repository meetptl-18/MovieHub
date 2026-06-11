import { NavLink, useNavigate } from "react-router-dom";
import { useState } from "react";

function Navbar() {
  const navigate = useNavigate();
  const [input, setInput] = useState("");

  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/login");
  };

  const handleSearch = () => {
    if (!input.trim()) return;
    navigate(`/search/${input}`);
    setInput("");
  };

  return (
    <nav className="bg-gray-900 text-white px-8 py-4 flex items-center justify-between flex-wrap gap-6 fixed top-0 left-0 w-full z-50">
      <div className="flex items-center gap-6">
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? "text-blue-400 font-bold" : "hover:text-blue-400"
          }
        >
          Home
        </NavLink>

        <NavLink
          to="/popular"
          className={({ isActive }) =>
            isActive ? "text-blue-400 font-bold" : "hover:text-blue-400"
          }
        >
          Popular
        </NavLink>

        <NavLink
          to="/toprated"
          className={({ isActive }) =>
            isActive ? "text-blue-400 font-bold" : "hover:text-blue-400"
          }
        >
          Top Rated
        </NavLink>

        <NavLink
          to="/upcoming"
          className={({ isActive }) =>
            isActive ? "text-blue-400 font-bold" : "hover:text-blue-400"
          }
        >
          Upcoming
        </NavLink>

        <NavLink
          to="/watchlist"
          className={({ isActive }) =>
            isActive ? "text-blue-400 font-bold" : "hover:text-blue-400"
          }
        >
          Watchlist
        </NavLink>
      </div>

      <div className="flex items-center gap-3">
        <input
          type="text"
          placeholder="Search movie..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          className="w-64 px-4 py-2 bg-white text-black border-2 border-gray-300 rounded-lg outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
        />

        <button
          onClick={handleSearch}
          className="bg-blue-600 px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          Search
        </button>

        {isLoggedIn && (
          <button
            onClick={handleLogout}
            className="bg-red-600 px-4 py-2 rounded-lg hover:bg-red-700"
          >
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}

export default Navbar;

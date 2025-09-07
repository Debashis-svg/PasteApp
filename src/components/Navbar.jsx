import React from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 bg-gradient-to-r from-teal-400 via-emerald-500 to-cyan-500 shadow-md">
      <div className="flex flex-row gap-6 justify-evenly items-center py-4">
        <NavLink
          to="/"
          className={({ isActive }) =>
            `px-5 py-2 rounded-xl font-semibold transition-all duration-300 ${
              isActive
                ? "bg-white text-emerald-600 shadow-md scale-105"
                : "text-white hover:text-gray-100 hover:scale-105"
            }`
          }
        >
          Home
        </NavLink>

        <NavLink
          to="/pastes"
          className={({ isActive }) =>
            `px-5 py-2 rounded-xl font-semibold transition-all duration-300 ${
              isActive
                ? "bg-white text-emerald-600 shadow-md scale-105"
                : "text-white hover:text-gray-100 hover:scale-105"
            }`
          }
        >
          Pastes
        </NavLink>
      </div>
    </nav>
  );
};

export default Navbar;

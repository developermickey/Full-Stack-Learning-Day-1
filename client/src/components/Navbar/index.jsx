import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <header className="w-full px-10 flex items-center justify-between bg-zinc-800 h-20 text-zinc-400 border-b-2 border-zinc-700">
      <h1 className="text-2xl uppercase font-semibold cursor-pointer hover:text-emerald-500">
        Logo
      </h1>
      <nav className="flex items-center space-x-10">
        <Link
          className="text-lg font-semibold cursor-pointer hover:text-emerald-500"
          to="/"
        >
          Home
        </Link>
        <Link
          className="text-lg font-semibold cursor-pointer hover:text-emerald-500"
          to="/about"
        >
          About
        </Link>
        <Link
          className="text-lg font-semibold cursor-pointer hover:text-emerald-500"
          to="/contact"
        >
          Contact
        </Link>
        <Link
          className="text-lg font-semibold cursor-pointer hover:text-emerald-500"
          to="/login"
        >
          Login
        </Link>
        <Link
          className="text-lg font-semibold cursor-pointer hover:text-emerald-500"
          to="/register"
        >
          Register
        </Link>
      </nav>
    </header>
  );
};

export default Navbar;

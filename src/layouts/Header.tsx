import React from "react";
import { NavLink } from "react-router";

const Header = () => {
  return (
    <header className="bg-amber-300 py-10">
      <img />
      <h1>My Store</h1>

      <nav>
        {/* <a href="/about">About</a>
        <a href="/">Home</a> */}

        <NavLink
          className={({ isActive }) =>
            isActive ? "underline text-rose-800" : "text-black"
          }
          to="/about"
        >
          About
        </NavLink>
        <NavLink
          className={({ isActive }) =>
            isActive ? "underline text-rose-800" : "text-black"
          }
          to="/"
        >
          Home
        </NavLink>
      </nav>
    </header>
  );
};

export default Header;

import React, { useEffect, useState } from "react";
import { SunIcon, MoonIcon } from "@heroicons/react/24/solid";

const Navbar = ({ theme, toggleTheme }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 100); // Slight delay
    return () => clearTimeout(timer);
  }, []);

  return (
    <nav
      className={`w-full px-6 md:px-12 py-4 flex justify-between items-center shadow-md 
      bg-white dark:bg-gray-900 transform transition-all duration-700 ease-out
      ${visible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-6"}`}
    >
      <h1 className="text-2xl font-mono font-bold text-gray-800 dark:text-white tracking-wide">
        Dynamic JS Calculator
      </h1>

      <button
        onClick={toggleTheme}
        className="p-2 rounded-full bg-gray-100 dark:bg-gray-700 
        hover:bg-gray-200 dark:hover:bg-gray-600 transition-all duration-300 transform active:scale-95"
        title="Toggle Theme"
      >
        <div className="transition-all duration-300 ease-in-out transform scale-100 opacity-100">
          {theme === "light" ? (
            <MoonIcon className="h-5 w-5 text-gray-800" />
          ) : (
            <SunIcon className="h-5 w-5 text-yellow-400" />
          )}
        </div>
      </button>
    </nav>
  );
};

export default Navbar;

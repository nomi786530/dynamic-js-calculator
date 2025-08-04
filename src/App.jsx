import React, { useState, useEffect } from "react";
import Calculator from "./components/Calculator";
import Navbar from "./components/Navbar";

const App = () => {
  const [theme, setTheme] = useState("dark");

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [theme]);

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-800 transition duration-300">
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <main className="flex justify-center items-start pt-12">
        <Calculator />
      </main>
    </div>
  );
};

export default App;

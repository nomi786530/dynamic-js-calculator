import React from "react";

const Button = ({ label, onClick }) => {
  const isOperator = ["+", "−", "×", "÷", "=", "C"].includes(label);

  const classes = isOperator
    ? "bg-blue-500 hover:bg-blue-600 text-white"
    : "bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-800 dark:text-white";

  return (
    <button
      onClick={() => onClick(label)}
      className={`p-4 rounded text-lg font-semibold shadow-sm
        transition-all duration-300 ease-in-out transform
        active:scale-95 hover:scale-105 focus:ring-2 focus:ring-offset-2 focus:ring-blue-400
        ${classes}`}
    >
      {label}
    </button>
  );
};

export default Button;

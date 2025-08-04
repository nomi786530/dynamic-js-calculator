import React, { useEffect, useState } from "react";
import Display from "./Display";
import Button from "./Button";

const Calculator = () => {
  const [current, setCurrent] = useState("");
  const [operator, setOperator] = useState(null);
  const [previous, setPrevious] = useState("");
  const [justEvaluated, setJustEvaluated] = useState(false);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setTimeout(() => setAnimate(true), 50);
  }, []);

  const handleButtonClick = (value) => {
    if (!isNaN(value)) {
      // If number is pressed
      if (justEvaluated) {
        setCurrent(value);
        setJustEvaluated(false);
      } else {
        setCurrent((prev) => prev + value);
      }
    } else if (value === "C") {
      // Clear all
      setCurrent("");
      setPrevious("");
      setOperator(null);
      setJustEvaluated(false);
    } else if (value === "=") {
      // Evaluate expression
      if (current === "" || previous === "" || operator === null) return;

      const a = parseFloat(previous);
      const b = parseFloat(current);
      let res = "";

      switch (operator) {
        case "+":
          res = a + b;
          break;
        case "−":
          res = a - b;
          break;
        case "×":
          res = a * b;
          break;
        case "÷":
          res = b === 0 ? "Syntax Error" : a / b;
          break;
        default:
          return;
      }

      setCurrent(res.toString());
      setPrevious("");
      setOperator(null);
      setJustEvaluated(true);
    } else {
      // Operator clicked

      // ✅ If user changes operator before entering second number
      if (current === "" && previous !== "") {
        setOperator(value);
        return;
      }

      if (current === "") return;

      if (previous !== "" && operator !== null && !justEvaluated) {
        handleButtonClick("=");
        setPrevious(current);
      } else {
        setPrevious(current);
        setJustEvaluated(false);
      }

      setCurrent("");
      setOperator(value);
    }
  };

  const buildDisplay = () => {
    if (justEvaluated && current) return current;
    if (operator && previous && !current) return `${previous} ${operator}`;
    if (operator && previous && current) return `${previous} ${operator} ${current}`;
    if (current) return current;
    return "0";
  };

  const displayValue = buildDisplay();

  const buttons = [
    "7", "8", "9", "÷",
    "4", "5", "6", "×",
    "1", "2", "3", "−",
    "0", "C", "=", "+"
  ];

  return (
    <div
      className={`
        bg-gray-100 dark:bg-gray-800 p-4 rounded-xl w-[320px] mx-auto mt-19 shadow-2xl
        transition-transform duration-700 ease-out
        ${animate ? "opacity-100 scale-100" : "opacity-0 scale-90"}
      `}
      style={{
        transition: "opacity 0.7s ease, transform 0.7s ease",
      }}
    >
      <Display value={displayValue} />
      <div className="grid grid-cols-4 gap-3 mt-4">
        {buttons.map((btn, i) => (
          <Button key={i} label={btn} onClick={handleButtonClick} />
        ))}
      </div>
    </div>
  );
};

export default Calculator;

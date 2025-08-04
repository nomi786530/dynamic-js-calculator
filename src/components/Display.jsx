import React from "react";
import { AnimatePresence, motion } from "framer-motion";

const Display = ({ value }) => {
  const isError = value === "Syntax Error";

  return (
    <div className="bg-gray-100 dark:bg-gray-700 text-right p-4 rounded text-2xl font-mono border border-gray-300 dark:border-gray-600 h-[60px] flex items-center justify-end overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.span
          key={value}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
          className={`block w-full text-right ${
            isError
              ? "text-red-500"
              : "text-gray-800 dark:text-white"
          }`}
        >
          {value || "0"}
        </motion.span>
      </AnimatePresence>
    </div>
  );
};

export default Display;

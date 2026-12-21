import React, { useState } from "react";
import { motion } from "framer-motion";
import NavTitle from "./NavTitle";

const Color = ({ selectedColor, onSelectColor }) => {
  const [showColors, setShowColors] = useState(true);
  const colors = [
{"_id": 900, "title": "Blue", "base": "#2b4a8b"},
{"_id": 901, "title": "Red", "base": "#a3322c"},
{"_id": 902, "title": "Yellow", "base": "#d99a1e"},
{"_id": 903, "title": "Pink", "base": "#c4607f"},
{"_id": 904, "title": "Green", "base": "#4d6b3a"},
{"_id": 905, "title": "Brown", "base": "#8b5a2b"},
{"_id": 906, "title": "Grey", "base": "#8d8a86"}
  ];

  return (
    <div>
      <div onClick={() => setShowColors(!showColors)} className="cursor-pointer">
        <NavTitle title="Shop by Color" icons={true} />
      </div>
      {showColors && (
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          <ul className="flex flex-col gap-2 text-sm lg:text-base">
            {colors.map((item) => {
              const isSelected = selectedColor === item.title;
              return (
                <li
                  key={item._id}
                  onClick={() => onSelectColor && onSelectColor(isSelected ? null : item.title)}
                  className={`border-b-[1px] border-b-border pb-2 flex items-center justify-between cursor-pointer duration-200 transition-colors ${
                    isSelected
                      ? "font-bold text-primeColor border-b-primeColor"
                      : "text-secondary hover:text-primeColor hover:border-gray-400"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span
                      style={{ background: item.base }}
                      className="w-3.5 h-3.5 rounded-full border border-gray-300 inline-block shadow-xs"
                    ></span>
                    <span>{item.title}</span>
                  </div>
                  {isSelected && (
                    <span className="text-xs bg-primeColor text-white px-2 py-0.5 rounded-full">
                      Selected
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        </motion.div>
      )}
    </div>
  );
};

export default Color;

import React from "react";
import Button from "./Button";

interface KeypadProps {
  onButtonClick: (value: string) => void;
}

const Keypad: React.FC<KeypadProps> = ({ onButtonClick }) => {
  const buttons = [
    { label: "AC", value: "clear", type: "function" },
    { label: "+/-", value: "negate", type: "function" },
    { label: "%", value: "%", type: "operator" },
    { label: "÷", value: "/", type: "operator" },
    { label: "7", value: "7", type: "number" },
    { label: "8", value: "8", type: "number" },
    { label: "9", value: "9", type: "number" },
    { label: "×", value: "*", type: "operator" },
    { label: "4", value: "4", type: "number" },
    { label: "5", value: "5", type: "number" },
    { label: "6", value: "6", type: "number" },
    { label: "-", value: "-", type: "operator" },
    { label: "1", value: "1", type: "number" },
    { label: "2", value: "2", type: "number" },
    { label: "3", value: "3", type: "number" },
    { label: "+", value: "+", type: "operator" },
    { label: "0", value: "0", type: "number" },
    { label: ".", value: ".", type: "number" },
    { label: "=", value: "equals", type: "operator" },
  ];

  return (
    <div className="grid grid-cols-4 gap-2">
      {buttons.map(({ label, value, type }) => (
        <Button
          key={value}
          label={label}
          onClick={() => onButtonClick(value)}
          className={`${
            label === "0" ? "col-span-2" : ""
          } ${
            type === "operator"
              ? "bg-orange-500 hover:bg-orange-600"
              : type === "function"
              ? "bg-gray-500 hover:bg-gray-600"
              : "bg-gray-700 hover:bg-gray-800"
          }`}
        />
      ))}
    </div>
  );
};

export default Keypad;

"use client";

import React, { useState } from "react";
import Display from "./Display";
import Keypad from "./Keypad";
import { evaluate } from "mathjs";

const Calculator: React.FC = () => {
  const [displayValue, setDisplayValue] = useState("0");
  const [operator, setOperator] = useState<string | null>(null);
  const [prevValue, setPrevValue] = useState<number | null>(null);
  const [clearDisplay, setClearDisplay] = useState(false);

  const handleButtonClick = (value: string) => {
    if (!isNaN(Number(value)) || value === ".") {
      if (clearDisplay) {
        setDisplayValue(value);
        setClearDisplay(false);
      } else {
        setDisplayValue(
          displayValue === "0" && value !== "." ? value : displayValue + value
        );
      }
    } else {
      const performCalculation = () => {
        if (operator && prevValue !== null) {
          const currentVal = parseFloat(displayValue);
          try {
            const result = evaluate(`${prevValue} ${operator} ${currentVal}`);
            setDisplayValue(String(result));
            setPrevValue(result);
          } catch (error) {
            setDisplayValue("Error");
            setPrevValue(null);
            setOperator(null);
          }
        }
      };

      switch (value) {
        case "clear":
          setDisplayValue("0");
          setOperator(null);
          setPrevValue(null);
          break;
        case "negate":
          setDisplayValue(String(parseFloat(displayValue) * -1));
          break;
        case "equals":
          performCalculation();
          setOperator(null);
          break;
        case "/":
        case "*":
        case "-":
        case "+":
          if (operator && prevValue !== null && !clearDisplay) {
            performCalculation();
          } else {
            setPrevValue(parseFloat(displayValue));
          }
          setOperator(value);
          setClearDisplay(true);
          break;
        case "%":
          setDisplayValue(String(parseFloat(displayValue) / 100));
          break;
      }
    }
  };

  return (
    <div className="bg-black bg-opacity-50 rounded-lg p-4 shadow-lg">
      <Display value={displayValue} />
      <Keypad onButtonClick={handleButtonClick} />
    </div>
  );
};

export default Calculator;

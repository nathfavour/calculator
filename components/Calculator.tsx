"use client";

import React, { useContext, useState } from "react";
import Display from "./Display";
import { evaluate } from "mathjs";
import NaturalLanguageInput from "./NaturalLanguageInput";
import { processNaturalLanguage } from "@/utils/naturalLanguage";
import { ModeContext } from "@/context/ModeContext";
import BasicKeypad from "./BasicKeypad";
import ScientificKeypad from "./ScientificKeypad";
import ProgrammerKeypad from "./ProgrammerKeypad";

const Calculator: React.FC = () => {
  const [displayValue, setDisplayValue] = useState("0");
  const [operator, setOperator] = useState<string | null>(null);
  const [prevValue, setPrevValue] = useState<number | null>(null);
  const [clearDisplay, setClearDisplay] = useState(false);
  const [base, setBase] = useState(10);
  const { mode } = useContext(ModeContext);

  const handleButtonClick = (value: string) => {
    if (!isNaN(parseInt(value, base)) || value === ".") {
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
          const currentVal = parseInt(displayValue, base);
          try {
            const result = evaluate(`${prevValue} ${operator} ${currentVal}`);
            setDisplayValue(result.toString(base));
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
          setDisplayValue((parseInt(displayValue, base) * -1).toString(base));
          break;
        case "equals":
          performCalculation();
          setOperator(null);
          break;
        case "/":
        case "*":
        case "-":
        case "+":
        case "and":
        case "or":
        case "xor":
        case "<<":
        case ">>":
          if (operator && prevValue !== null && !clearDisplay) {
            performCalculation();
          } else {
            setPrevValue(parseInt(displayValue, base));
          }
          setOperator(value);
          setClearDisplay(true);
          break;
        case "%":
          setDisplayValue((parseInt(displayValue, base) / 100).toString(base));
          break;
        case "sin":
        case "cos":
        case "tan":
        case "log":
        case "sqrt":
        case "not":
          try {
            const result = evaluate(`${value}(${displayValue})`);
            setDisplayValue(String(result));
          } catch (error) {
            setDisplayValue("Error");
          }
          break;
        case "hex":
          setBase(16);
          setDisplayValue(parseInt(displayValue, base).toString(16));
          break;
        case "dec":
          setBase(10);
          setDisplayValue(parseInt(displayValue, base).toString(10));
          break;
        case "oct":
          setBase(8);
          setDisplayValue(parseInt(displayValue, base).toString(8));
          break;
        case "bin":
          setBase(2);
          setDisplayValue(parseInt(displayValue, base).toString(2));
          break;
      }
    }
  };

  const handleNaturalLanguageProcess = (query: string) => {
    try {
      const expression = processNaturalLanguage(query);
      if (expression.includes('=')) {
        setDisplayValue(expression);
      } else {
        const result = evaluate(expression);
        setDisplayValue(String(result));
      }
    } catch (error) {
      setDisplayValue("Error");
    }
  };

  return (
    <div className="bg-black bg-opacity-50 rounded-lg p-4 shadow-lg">
      <NaturalLanguageInput onProcess={handleNaturalLanguageProcess} />
      <Display value={displayValue} />
      {mode === 'basic' && <BasicKeypad onButtonClick={handleButtonClick} />}
      {mode === 'scientific' && <ScientificKeypad onButtonClick={handleButtonClick} />}
      {mode === 'programmer' && <ProgrammerKeypad onButtonClick={handleButtonClick} />}
    </div>
  );
};

export default Calculator;

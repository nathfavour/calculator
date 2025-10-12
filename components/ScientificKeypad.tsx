"use client";

import React from 'react';
import Button from './Button';

interface ScientificKeypadProps {
  onButtonClick: (value: string) => void;
}

const ScientificKeypad: React.FC<ScientificKeypadProps> = ({ onButtonClick }) => {
  const buttons = [
    'sin', 'cos', 'tan', 'log', 'sqrt',
    '7', '8', '9', '/', 'clear',
    '4', '5', '6', '*', 'negate',
    '1', '2', '3', '-', '%',
    '0', '.', '=', '+',
  ];

  return (
    <div className="grid grid-cols-5 gap-2">
      {buttons.map((btn) => (
        <Button key={btn} label={btn} onClick={() => onButtonClick(btn)} />
      ))}
    </div>
  );
};

export default ScientificKeypad;

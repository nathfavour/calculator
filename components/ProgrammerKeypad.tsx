"use client";

import React from 'react';
import Button from './Button';

interface ProgrammerKeypadProps {
  onButtonClick: (value: string) => void;
}

const ProgrammerKeypad: React.FC<ProgrammerKeypadProps> = ({ onButtonClick }) => {
  const buttons = [
    'hex', 'dec', 'oct', 'bin',
    '7', '8', '9', '<<', '>>',
    '4', '5', '6', 'and', 'or',
    '1', '2', '3', 'xor', 'not',
    '0', '.', '=',
  ];

  return (
    <div className="grid grid-cols-4 gap-2">
      {buttons.map((btn) => (
        <Button key={btn} label={btn} onClick={() => onButtonClick(btn)} />
      ))}
    </div>
  );
};

export default ProgrammerKeypad;

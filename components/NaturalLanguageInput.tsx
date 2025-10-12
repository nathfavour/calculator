"use client";

import React, { useState } from 'react';
import { Autocomplete, TextField, Button, Box } from '@mui/material';

interface NaturalLanguageInputProps {
  onProcess: (expression: string) => void;
}

const NaturalLanguageInput: React.FC<NaturalLanguageInputProps> = ({ onProcess }) => {
  const [inputValue, setInputValue] = useState('');

  const suggestions = [
    'what is 5 plus 3?',
    'solve 2x + 5 = 15',
    'sin(90 deg)',
    'cos(pi)',
    'tan(45 deg)',
    'sqrt(16)',
    'log(100)',
    '10!',
  ];

  const handleInputChange = (event: React.SyntheticEvent, newValue: string) => {
    setInputValue(newValue);
  };

  const handleProcessClick = () => {
    onProcess(inputValue);
  };

  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
      <Autocomplete
        freeSolo
        options={suggestions}
        inputValue={inputValue}
        onInputChange={handleInputChange}
        renderInput={(params) => (
          <TextField {...params} label="Enter your command" variant="outlined" />
        )}
        sx={{ flexGrow: 1 }}
      />
      <Button variant="contained" onClick={handleProcessClick}>
        Process
      </Button>
    </Box>
  );
};

export default NaturalLanguageInput;

'use client';

import Calculator from "@/components/Calculator";
import { Box } from "@mui/material";

export default function Home() {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Calculator />
    </Box>
  );
}

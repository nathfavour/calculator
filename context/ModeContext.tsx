"use client";

import React, 'react';

type Mode = 'basic' | 'scientific' | 'programmer';

interface ModeContextType {
    mode: Mode;
    setMode: (mode: Mode) => void;
}

export const ModeContext = React.createContext<ModeContextType>({
    mode: 'basic',
    setMode: () => { },
});

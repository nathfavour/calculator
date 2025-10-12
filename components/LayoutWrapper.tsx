"use client";

import React, { useState } from "react";
import { Box, CssBaseline, ThemeProvider, Toolbar } from "@mui/material";
import theme from "../theme";
import Sidebar from "@/components/Sidebar";
import BottomBar from "@/components/BottomBar";
import Header from "@/components/Header";
import { ModeContext } from "@/context/ModeContext";

interface LayoutWrapperProps {
    children: React.ReactNode;
}

export default function LayoutWrapper({ children }: LayoutWrapperProps) {
    const drawerWidth = 240;
    const [mobileOpen, setMobileOpen] = useState(false);
    const [mode, setMode] = useState<'basic' | 'scientific' | 'programmer'>('basic');

    const handleDrawerToggle = () => {
        setMobileOpen(!mobileOpen);
    };

    return (
        <ModeContext.Provider value={{ mode, setMode }}>
            <ThemeProvider theme={theme}>
                <CssBaseline />
                <Box sx={{ display: 'flex' }}>
                    <Header drawerWidth={drawerWidth} handleDrawerToggle={handleDrawerToggle} />
                    <Sidebar drawerWidth={drawerWidth} mobileOpen={mobileOpen} handleDrawerToggle={handleDrawerToggle} />
                    <Box
                        component="main"
                        sx={{ flexGrow: 1, p: 3, width: { sm: `calc(100% - ${drawerWidth}px)` } }}
                    >
                        <Toolbar />
                        {children}
                    </Box>
                    <BottomBar />
                </Box>
            </ThemeProvider>
        </ModeContext.Provider>
    );
}

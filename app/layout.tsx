"use client"
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Box, CssBaseline, ThemeProvider, Toolbar } from "@mui/material";
import theme from "../theme";
import Sidebar from "@/components/Sidebar";
import BottomBar from "@/components/BottomBar";
import Header from "@/components/Header";
import React, { useState } from "react";
import { ModeContext } from "@/context/ModeContext";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
    title: "Ultimate Calculator",
    description: "A feature-rich calculator with different modes and natural language input.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    const drawerWidth = 240;
    const [mobileOpen, setMobileOpen] = React.useState(false);
    const [mode, setMode] = useState<'basic' | 'scientific' | 'programmer'>('basic');

    const handleDrawerToggle = () => {
        setMobileOpen(!mobileOpen);
    };

    return (
        <html lang="en">
            <ModeContext.Provider value={{ mode, setMode }}>
                <ThemeProvider theme={theme}>
                    <CssBaseline />
                    <body className={inter.className}>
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
                    </body>
                </ThemeProvider>
            </ModeContext.Provider>
        </html>
    );
}

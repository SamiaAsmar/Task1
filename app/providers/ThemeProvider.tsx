'use client';

import { ThemeProvider, CssBaseline, IconButton } from '@mui/material';
import { ReactNode, useState } from 'react';
import { lightTheme, darkTheme } from '@/app/theme/theme';
import { Moon, Sun } from 'lucide-react';

interface Props {
    children: ReactNode;
}

    export default function AppThemeProvider({ children }: Props) {
    const [darkMode, setDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
        const saved = localStorage.getItem('darkMode');
        return saved === 'true';
        }
        return false; 
    });

    const toggleTheme = () => {
        setDarkMode((prev) => {
        const newMode = !prev;
        if (typeof window !== 'undefined') {
            localStorage.setItem('darkMode', newMode.toString());
        }
        return newMode;
        });
    };
    return (
        <ThemeProvider theme={darkMode ? darkTheme : lightTheme}>
        <CssBaseline />
        
        <IconButton 
            onClick={toggleTheme} 
            style={{ position: 'fixed', top: 10, left: 20, zIndex: 99999 }}
        >
            {darkMode ? <Sun /> : <Moon />}
        </IconButton>

        {children}
        </ThemeProvider>
    );
    }

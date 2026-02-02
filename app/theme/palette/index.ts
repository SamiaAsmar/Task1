import type { PaletteOptions } from '@mui/material';

export const lightPalette: PaletteOptions = {
    mode: 'light',
    primary: {
        light: '#63a4ff',
        main: '#3b82f6',
        dark: '#004ba0',
        contrastText: '#fff',
    },
    secondary: {
        main: '#ff4081',
    },
    background: {
        default: '#f5f5f5',
    },
    text: {
        primary: '#000',
        secondary: '#555',
    },
};

export const darkPalette: PaletteOptions = {
    mode: 'dark',
    primary: {
        light: '#a6c8ff',
        main: '#2563eb',
        dark: '#5d99c6',
        contrastText: '#000',
    },
    secondary: {
        main: '#f48fb1',
    },
    background: {
        default: '#0C101F',
    },
    text: {
        primary: '#fff',
        secondary: '#aaa',
    },
};

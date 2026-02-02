// theme/index.ts
import { createTheme } from '@mui/material/styles';
import { darkPalette, lightPalette } from './palette';
import Overrides from './overrides';

export const lightTheme = createTheme({
    palette: lightPalette,
    typography: {
    fontFamily: 'Poppins, Arial, sans-serif',
    },
    components: Overrides(),
});

export const darkTheme = createTheme({
    palette: darkPalette,
    typography: {
    fontFamily: 'Poppins, Arial, sans-serif',
    },
    components: Overrides(),
});

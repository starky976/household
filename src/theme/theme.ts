import { blue, green, red } from '@mui/material/colors';
import { createTheme } from '@mui/material/styles';
import { PaletteColor } from '@mui/material/styles/createPalette';

// Declare custom palette colors
declare module '@mui/material/styles' {
    interface Palette {
        incomeColor: Palette['primary'];
        expenseColor: Palette['primary'];
        balanceColor: Palette['primary'];
    }
    interface PaletteOptions {
        incomeColor?: PaletteOptions['primary'];
        expenseColor?: PaletteOptions['primary'];
        balanceColor?: PaletteOptions['primary'];
    }
}

const theme = createTheme({
    palette: {
        primary: {
            main: '#1976d2', // blue
        },
        secondary: {
            main: '#ff9800', // orange
        },
        error: {
            main: '#d32f2f', // red
        },

        text: {
            primary: '#212121',
            secondary: '#757575',
        },
        incomeColor: {
            light: red[300],
            main: red[500],
            dark: red[700],
            contrastText: '#fff',
        },
        expenseColor: {
            light: green[300],
            main: green[500],
            dark: green[700],
            contrastText: '#fff',
        },
        balanceColor: {
            light: blue[300],
            main: blue[500],
            dark: blue[700],
            contrastText: '#fff',
        }
    },
    typography: {
        
        fontFamily: '"Noto Sans JP","Roboto", "Helvetica", "Arial", sans-serif',
        fontWeightLight : 400,
        fontWeightMedium : 500,
        fontWeightBold : 700,
        fontSize: 16,
        h1: {
            fontSize: '2rem',
            fontWeight: 700,
        },
        h2: {
            fontSize: '1.5rem',
            fontWeight: 600,
        },
        body1: {
            fontSize: '1rem',
        },
    },
    shape: {
        borderRadius: 8,
    },
    spacing: 8,
});

export default theme;
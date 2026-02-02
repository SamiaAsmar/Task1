import { OwnerStateThemeType } from './index';

const PaperOverride = () => {
    return {
        MuiPaper: {
        styleOverrides: {
            root: ({ theme }: OwnerStateThemeType) => ({
            padding: `${theme.spacing(1.75, 3)}`,
            backgroundColor: theme.palette.background.paper,
            color: theme.palette.text.primary,
            border: `1px solid ${theme.palette.divider}`,
            borderRadius: 12,
            transition: 'all 0.3s ease',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            "&:hover": {
                transform: 'translateY(-5px)',
                boxShadow: '0 8px 16px rgba(0,0,0,0.08)',
                borderColor: theme.palette.primary.light,
            },
            }),
        },
        },
    };
};

export default PaperOverride;

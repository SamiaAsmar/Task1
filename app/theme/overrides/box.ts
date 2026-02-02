import { OwnerStateThemeType } from './index';

const BoxOverride = () => {
    return {
        MuiBox: {
        styleOverrides: {
            root: ({ theme }: OwnerStateThemeType) => ({
            padding: `${theme.spacing(10, 5)}`,
            backgroundColor: theme.palette.primary.main,
            width: '100%',
            borderRadius: '24px',
            }),
        },
        },
    };
};
export default BoxOverride;

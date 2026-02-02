import { OwnerStateThemeType } from './index'
const Button = () => {
    return {
        MuiButton: {
        defaultProps: {
            disableElevation: true, 
        },
        styleOverrides: {
            root: ({ ownerState, theme }: OwnerStateThemeType) => ({
            textTransform: "none", 
            borderRadius: 14,
            fontWeight: 500,
            fontSize: "0.9rem",
            ...(ownerState.size === 'medium' &&
            ownerState.variant === 'text' && {
            padding: `${theme.spacing(1.75, 3)}`
            }),
            }),

            contained: ({ theme }: OwnerStateThemeType) => ({
                textTransform: "none", 
                boxShadow: "none",
                fontWeight: 500,
                backgroundColor: theme.palette.primary.main,
                color: theme.palette.primary.contrastText,
                "&:hover": {
                backgroundColor: theme.palette.primary.dark,
                boxShadow: "none",
            },
            }),

            outlined: ({ theme }: OwnerStateThemeType) => ({
            borderWidth: "2px",
            fontWeight: 500,
            borderColor: theme.palette.primary.main,
            color: theme.palette.primary.main,
            "&:hover": {
                backgroundColor: theme.palette.action.hover,
                borderColor: theme.palette.primary.dark,
            },
            }),

            text: ({ theme }: OwnerStateThemeType) => ({
            color: theme.palette.primary.main,
            "&:hover": {
                backgroundColor: theme.palette.action.hover,
            },
            }),

            sizeSmall: ({ ownerState, theme }: OwnerStateThemeType) => ({
            lineHeight: 1.693,
            ...(ownerState.variant === 'text' && {
                padding: `${theme.spacing(1, 2.25)}`
            }),
            ...(ownerState.variant === 'contained' && {
                padding: `${theme.spacing(1, 3.25)}`
            }),
            ...(ownerState.variant === 'outlined' && {
                lineHeight: 1.539,
                padding: `${theme.spacing(1, 3)}`
            })
            }),

        sizeLarge: ({ ownerState, theme }: OwnerStateThemeType) => ({
            lineHeight: 1.74,
            ...(ownerState.variant === 'text' && {
                padding: `${theme.spacing(2, 5.5)}`
            }),
            ...(ownerState.variant === 'contained' && {
                padding: `${theme.spacing(2, 6.5)}`
            }),
            ...(ownerState.variant === 'outlined' && {
                lineHeight: 1.6,
                padding: `${theme.spacing(2, 6.25)}`
            })
            }),
            },
        },
    };
};
export default Button;

import { OwnerStateThemeType } from '.'

const Chip = () => {
    return {
        MuiChip: {
        styleOverrides: {
            root: {
            '&.MuiChip-rounded': {
                borderRadius: 4,            }
            },
            outlined: ({ theme }: OwnerStateThemeType) => ({
            '&.MuiChip-colorDefault': {
                borderColor: theme.palette.primary.main,
                backgroundColor: theme.palette.primary.light,
                color:theme.palette.text.primary

            }
            }),
            avatar: ({ theme }: OwnerStateThemeType) => ({
            color: theme.palette.text.primary
            }),
            deletableColorPrimary: ({ theme }: OwnerStateThemeType) => ({
            '& .MuiChip-deleteIcon': {
                color: theme.palette.primary.main,
                '&:hover': {
                color: theme.palette.primary.main
                }
            }
            }),
            deletableColorSecondary: ({ theme }: OwnerStateThemeType) => ({
            '& .MuiChip-deleteIcon': {
                color: theme.palette.secondary.main,
                '&:hover': {
                color: theme.palette.secondary.main
                }
            }
            }),
            deletableColorSuccess: ({ theme }: OwnerStateThemeType) => ({
            '& .MuiChip-deleteIcon': {
                color: theme.palette.success.main,
                '&:hover': {
                color: theme.palette.success.main
                }
            }
            }),
            deletableColorError: ({ theme }: OwnerStateThemeType) => ({
            '& .MuiChip-deleteIcon': {
                color: theme.palette.error.main,
                '&:hover': {
                color: theme.palette.error.main
                }
            }
            }),
            deletableColorWarning: ({ theme }: OwnerStateThemeType) => ({
            '& .MuiChip-deleteIcon': {
                color: theme.palette.warning.main,
                '&:hover': {
                color: theme.palette.warning.main
                }
            }
            }),
            deletableColorInfo: ({ theme }: OwnerStateThemeType) => ({
            '& .MuiChip-deleteIcon': {
                color: theme.palette.info.main,
                '&:hover': {
                color: theme.palette.info.main
                }
            }
            })
        }
        }
    }
}

export default Chip

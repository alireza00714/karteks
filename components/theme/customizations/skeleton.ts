import { Components, Theme } from '@mui/material/styles'

export const skeletonCustomizations: Components<Theme>['MuiSkeleton'] = {
  styleOverrides: {
    root: {
      backgroundColor: 'var(--color-gray-400)',
    },
    rounded: {
      borderRadius: 8,
    },
    text: {
      borderRadius: 4,
    },
  },
}


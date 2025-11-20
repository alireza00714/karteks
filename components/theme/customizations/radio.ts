import { Components, Theme } from '@mui/material/styles'

export const radioCustomizations: Components<Theme>['MuiRadio'] = {
  styleOverrides: {
    root: {
      color: 'var(--color-gray-700)',
      '&.Mui-checked': {
        color: 'var(--color-brand-500)',
      },
      '& .MuiSvgIcon-root': {
        fontSize: 20,
      },
    },
  },
}

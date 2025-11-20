import { Components, Theme } from '@mui/material'

export const dialogCustomizations: Components<Theme>['MuiDialog'] = {
  styleOverrides: {
    paper: {
      borderRadius: '1rem',
      padding: '1.25rem',
    },
  },
}

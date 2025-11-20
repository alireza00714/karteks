import { Components, Theme } from '@mui/material'

export const dialogContentCustomizations: Components<Theme>['MuiDialogContent'] = {
  styleOverrides: {
    root: {
      padding: '0',
    },
  },
}

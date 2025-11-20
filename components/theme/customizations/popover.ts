import { Components, Theme } from '@mui/material/styles'

export const popoverCustomizations: Components<Theme>['MuiPopover'] = {
  styleOverrides: {
    paper: {
      borderRadius: 10,
      boxShadow: '2px 0px 8px 0px #000E1A1A',
    },
  },
}
import { Components, Theme } from '@mui/material/styles'

export const paperCustomizations: Components<Theme>['MuiPaper'] = {
  defaultProps: { elevation: 0, variant: 'elevation' },
  styleOverrides: {
    root: {
      borderRadius: 16,
      backgroundColor: 'var(--color-gray-100)',
    },
  },
}

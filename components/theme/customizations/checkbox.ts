import { Components, Theme } from '@mui/material/styles'

export const checkboxCustomizations: Components<Theme>['MuiCheckbox'] = {
  styleOverrides: {
    root: {
      borderRadius: '1rem',
      '& .MuiSvgIcon-root': { fontSize: 18 },
      color: 'var(--color-brand-500)',
      '&.Mui-checked': { color: 'var(--color-brand-500)' },
    },
  },
}

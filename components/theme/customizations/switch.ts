import { Components, Theme } from '@mui/material/styles'

export const switchCustomizations: Components<Theme>['MuiSwitch'] = {
  styleOverrides: {
    thumb: {
      width: 16,
      height: 16,
      backgroundColor: 'var(--color-gray-100)',
    },
    root: {
      width: 40,
      height: 20,
      padding: 0,
      '& .MuiSwitch-switchBase': {
        padding: 0,
        transform: 'translateX(2px) translateY(2px)',
        '& + .MuiSwitch-track': {
          opacity: 1,
          backgroundColor: 'var(--color-gray-400)',
          borderRadius: 20,
        },
        '&.Mui-checked': {
          transform: 'translateX(22px) translateY(2px)',
          '& + .MuiSwitch-track': {
            opacity: 1,
            backgroundColor: 'var(--color-brand-500)',
          },
        },
        '&.Mui-disabled': {
          '& + .MuiSwitch-track': {
            opacity: 1,
            backgroundColor: '',
          },
          '&.Mui-checked': {
            '& + .MuiSwitch-track': {
              opacity: 1,
              backgroundColor: '',
            },
          },
        },
      },
    },
  },
}

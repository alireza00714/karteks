import { Components, Theme } from '@mui/material/styles'

export const selectCustomizations: Components<Theme>['MuiSelect'] = {
  styleOverrides: {
    root: {
      '& .MuiSelect-icon': {
        color: 'var(--color-gray-700)',
      },
    },
    select: {
      padding: '0 12px',
    },
  },
  variants: [
    {
      props: { size: 'small' },
      style: {
        '& .MuiSelect-select': {
          fontSize: 'var(--text-body4)',
        },
      },
    },
    {
      props: { size: 'medium' },
      style: {
        '& .MuiSelect-select': {
          fontSize: 'var(--text-body4)',
        },
      },
    },
    {
      props: { size: 'large' },
      style: {
        '& .MuiSelect-select': {
          fontSize: 'var(--text-body3)',
        },
      },
    },
  ],
}

export const menuItemCustomizations: Components<Theme>['MuiMenuItem'] = {
  styleOverrides: {
    root: {
      minHeight: 36,
      '&.Mui-selected': {
        backgroundColor: 'transparent',
        color: 'var(--color-brand-500)',
        fontWeight: 500,
      },
    },
  },
}

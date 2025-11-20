import { Components, Theme } from '@mui/material/styles'

export const chipCustomizations: Components<Theme>['MuiChip'] = {
  defaultProps: {
    variant: 'filled',
    size: 'medium',
    clickable: false,
  },
  styleOverrides: {
    root: {
      padding: '5px 8px',
      fontSize: 'var(--text-subtitle5)',
      fontWeight: 'var(--font-weight-medium)',
      height: 28,
    },
    label: {
      padding: 0,
    },
  },
  variants: [
    {
      props: { color: 'yellow' },
      style: { backgroundColor: 'var(--color-yellow-100)', color: 'var(--color-yellow-300)' },
    },
    {
      props: { color: 'gray' },
      style: { backgroundColor: 'var(--color-gray-400)', color: 'var(--color-gray-800)' },
    },
    {
      props: { color: 'red' },
      style: { backgroundColor: 'var(--color-red-100)', color: 'var(--color-red-200)' },
    },
    {
      props: { color: 'green' },
      style: { backgroundColor: 'var(--color-green-100)', color: 'var(--color-green-200)' },
    },
  ],
}

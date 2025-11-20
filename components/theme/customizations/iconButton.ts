import { Components, Theme } from '@mui/material/styles'

export const iconButtonCustomizations: Components<Theme>['MuiIconButton'] = {
  styleOverrides: {
    root: {
      borderRadius: '0.5rem',
      minWidth: 'fit-content',
      minHeight: 'fit-content',
      boxShadow: 'none',
      '&:hover': {
        boxShadow: 'none',
      },
    },
  },
  variants: [
    {
      props: { color: 'brand' },
      style: {
        color: 'var(--color-brand-500)',
        fill: 'var(--color-brand-500)',
        '&:hover': {
          backgroundColor: 'var(--color-brand-50)',
          color: 'var(--color-brand-600)',
          fill: 'var(--color-brand-600)',
        },
        '&:disabled': {
          color: 'var(--color-brand-100)',
          fill: 'var(--color-brand-100)',
        },
      },
    },
    {
      props: { color: 'gray' },
      style: {
        color: 'var(--color-gray-900)',
        fill: 'var(--color-gray-900)',
        '&:hover': {
          backgroundColor: 'var(--color-gray-200)',
          color: 'var(--color-gray-900)',
          fill: 'var(--color-gray-900)',
        },
        '&:disabled': {
          color: 'var(--color-gray-400)',
          fill: 'var(--color-gray-400)',
        },
      },
    },
    {
      props: { color: 'green' },
      style: {
        color: 'var(--color-green-200)',
        fill: 'var(--color-green-200)',
        '&:hover': {
          backgroundColor: 'var(--color-green-100)',
          color: 'var(--color-green-300)',
          fill: 'var(--color-green-300)',
        },
        '&:disabled': {
          color: 'var(--color-green-100)',
          fill: 'var(--color-green-100)',
        },
      },
    },
    {
      props: { color: 'red' },
      style: {
        color: 'var(--color-red-200)',
        fill: 'var(--color-red-200)',
        '&:hover': {
          backgroundColor: 'var(--color-red-100)',
          color: 'var(--color-red-300)',
          fill: 'var(--color-red-300)',
        },
        '&:disabled': {
          color: 'var(--color-red-100)',
          fill: 'var(--color-red-100)',
        },
      },
    },
    {
      props: { size: 'xLarge' },
      style: {
        height: 48,
        padding: '0.75rem',
        fontSize: 'var(--text-button-large)',
        fontWeight: 'var(--font-weight-medium)',
        lineHeight: 'var(--leading-normal)',
      },
    },
    {
      props: { size: 'large' },
      style: {
        height: 40,
        paddingX: '0.75rem',
        paddingY: '0.5rem',
        fontSize: 'var(--text-button-medium)',
        fontWeight: 'var(--font-weight-medium)',
        lineHeight: 'var(--leading-normal)',
      },
    },
    {
      props: { size: 'medium' },
      style: {
        height: 32,
        paddingX: '0.5rem',
        paddingY: '0.375rem',
        fontSize: 'var(--text-button-medium)',
        fontWeight: 'var(--font-weight-medium)',
        lineHeight: 'var(--leading-normal)',
      },
    },
    {
      props: { size: 'small' },
      style: {
        height: 24,
        paddingX: '0.25rem',
        paddingY: '0.5rem',
        fontSize: 'var(--text-button-small)',
        fontWeight: 'var(--font-weight-medium)',
        lineHeight: 'var(--leading-normal)',
      },
    },
  ],
}

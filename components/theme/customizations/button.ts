import { Components, Theme } from '@mui/material/styles'

export const buttonCustomizations: Components<Theme>['MuiButton'] = {
  styleOverrides: {
    root: {
      borderRadius: '0.5rem',
      minWidth: 'fit-content',
      boxShadow: 'none',
      '&:hover': {
        boxShadow: 'none',
      },
    },
  },
  variants: [
    {
      props: { color: 'brand', variant: 'contained' },
      style: {
        backgroundColor: 'var(--color-brand-500)',
        color: 'var(--color-white)',
        fill: 'var(--color-white)',
        '&:hover': {
          backgroundColor: 'var(--color-brand-600)',
          fill: 'var(--color-white)',
        },
        '&:disabled': {
          color: 'var(--color-brand-200)',
          fill: 'var(--color-brand-200)',
          backgroundColor: 'var(--color-brand-50)',
        },
      },
    },
    {
      props: { color: 'brand', variant: 'outlined' },
      style: {
        border: '1.5px solid var(--color-brand-500)',
        color: 'var(--color-brand-500)',
        fill: 'var(--color-brand-500)',
        '&:hover': {
          backgroundColor: 'var(--color-brand-50)',
          fill: 'var(--color-brand-500)',
        },
        '&:disabled': {
          color: 'var(--color-brand-100)',
          fill: 'var(--color-brand-100)',
          backgroundColor: 'transparent',
        },
      },
    },
    {
      props: { color: 'brand', variant: 'text' },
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
      props: { color: 'gray', variant: 'contained' },
      style: {
        backgroundColor: 'var(--color-gray-700)',
        color: 'var(--color-white)',
        fill: 'var(--color-white)',
        '&:hover': {
          backgroundColor: 'var(--color-gray-800)',
          fill: 'var(--color-white)',
        },
        '&:disabled': {
          color: 'var(--color-white)',
          fill: 'var(--color-white)',
          backgroundColor: 'var(--color-gray-400)',
        },
      },
    },
    {
      props: { color: 'gray', variant: 'outlined' },
      style: {
        border: '1.5px solid var(--color-gray-700)',
        color: 'var(--color-gray-700)',
        fill: 'var(--color-gray-700)',
        '&:hover': {
          borderColor: 'var(--color-gray-700)',
          backgroundColor: 'var(--color-gray-200)',
          color: 'var(--color-gray-700)',
          fill: 'var(--color-gray-700)',
        },
        '&:disabled': {
          color: 'var(--color-gray-400)',
          fill: 'var(--color-gray-400)',
          borderColor: 'var(--color-gray-400)',
          backgroundColor: 'transparent',
        },
      },
    },
    {
      props: { color: 'gray', variant: 'text' },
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
      props: { color: 'green', variant: 'contained' },
      style: {
        backgroundColor: 'var(--color-green-200)',
        color: 'var(--color-white)',
        fill: 'var(--color-white)',
        '&:hover': {
          backgroundColor: 'var(--color-green-300)',
          fill: 'var(--color-white)',
        },
        '&:disabled': {
          backgroundColor: 'var(--color-green-100)',
          color: 'var(--color-gray-200)',
          fill: 'var(--color-gray-200)',
        },
      },
    },
    {
      props: { color: 'green', variant: 'outlined' },
      style: {
        border: '1.5px solid var(--color-green-200)',
        color: 'var(--color-green-200)',
        fill: 'var(--color-green-200)',
        '&:hover': {
          backgroundColor: 'var(--color-green-100)',
          color: 'var(--color-green-300)',
          borderColor: 'var(--color-green-300)',
          fill: 'var(--color-green-300)',
        },
        '&:disabled': {
          color: 'var(--color-green-100)',
          fill: 'var(--color-green-100)',
          borderColor: 'var(--color-green-100)',
          backgroundColor: 'transparent',
        },
      },
    },
    {
      props: { color: 'green', variant: 'text' },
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
      props: { color: 'red', variant: 'contained' },
      style: {
        backgroundColor: 'var(--color-red-200)',
        color: 'var(--color-white)',
        fill: 'var(--color-white)',
        '&:hover': {
          backgroundColor: 'var(--color-red-300)',
          fill: 'var(--color-white)',
        },
        '&:disabled': {
          backgroundColor: 'var(--color-red-100)',
          color: 'var(--color-gray-200)',
          fill: 'var(--color-gray-200)',
        },
      },
    },
    {
      props: { color: 'red', variant: 'outlined' },
      style: {
        border: '1.5px solid var(--color-red-200)',
        color: 'var(--color-red-200)',
        fill: 'var(--color-red-200)',
        '&:hover': {
          color: 'var(--color-red-300)',
          borderColor: 'var(--color-red-300)',
          backgroundColor: 'var(--color-red-100)',
          fill: 'var(--color-red-300)',
        },
        '&:disabled': {
          color: 'var(--color-red-100)',
          fill: 'var(--color-red-100)',
          borderColor: 'var(--color-red-100)',
          backgroundColor: 'transparent',
        },
      },
    },
    {
      props: { color: 'red', variant: 'text' },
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

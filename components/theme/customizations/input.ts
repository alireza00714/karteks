import { Components, Theme } from '@mui/material/styles'

export const inputCustomizations: Components<Theme>['MuiOutlinedInput'] = {
  styleOverrides: {
    root: {
      border: '1px solid var(--color-gray-500)',
      borderRadius: 8,
      '&.Mui-focused': { border: '1px solid var(--color-gray-700)' },
      '&.Mui-error': { border: '1px solid var(--color-red-200)' },
    },
    adornedEnd: {
      paddingRight: 12,
    },
    adornedStart: {
      paddingLeft: 12,
    },
    notchedOutline: {
      border: 'none',
    },
    input: {
      padding: '0 12px',
      variants: [
        {
          props: { size: 'small' },
          style: {
            height: 40,
            fontSize: 'var(--text-body4)',
          },
        },
        {
          props: { size: 'medium' },
          style: {
            height: 40,
            fontSize: 'var(--text-body4)',
          },
        },
        {
          props: { size: 'large' },
          style: {
            height: 48,
            fontSize: 'var(--text-body3)',
          },
        },
      ],
    },
  },
  variants: [
    {
      props: { size: 'small' },
      style: {
        height: 40,
        fontSize: 'var(--text-body4)',
      },
    },
    {
      props: { size: 'medium' },
      style: {
        height: 40,
      },
    },
    {
      props: { size: 'large' },
      style: {
        height: 48,
      },
    },
  ],
}

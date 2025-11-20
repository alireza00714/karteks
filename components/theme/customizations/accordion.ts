import { Components, Theme } from '@mui/material/styles'

export const accordionCustomizations: Components<Theme>['MuiAccordion'] = {
  defaultProps: {
    disableGutters: true,
    square: false,
  },
  variants: [
    {
      props: { variant: 'outlined' },
      style: {
        border: '1px solid var(--color-gray-500)',
        backgroundColor: 'transparent',
        '&.Mui-expanded': {
          border: '1px solid var(--color-gray-500)',
          backgroundColor: 'transparent',
        },
      },
    },
  ],
  styleOverrides: {
    root: {
      '&:not(:last-of-type)': {
        borderRadius: 16,
      },
      '&:not(:first-of-type)': {
        borderRadius: 16,
      },
      '&:last-of-type': {
        borderRadius: 16,
      },
      '&:first-of-type': {
        borderRadius: 16,
      },
      borderRadius: 16,
      backgroundColor: 'var(--color-gray-200)',
      border: 'none',
      boxShadow: 'none',
      '&.Mui-expanded': {
        margin: 0,
        border: 'none',
        backgroundColor: 'var(--color-gray-200)',
      },
      '&:before': {
        display: 'none',
      },
    },
  },
}

export const accordionSummaryCustomizations: Components<Theme>['MuiAccordionSummary'] = {
  styleOverrides: {
    root: {
      borderRadius: 16,
      minHeight: 64,
      padding: '16px',
      '&.Mui-expanded': { minHeight: 64 },
      '& .MuiAccordionSummary-content': {
        margin: 0,
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
      },
      '& .MuiAccordionSummary-expandIconWrapper': {
        width: 24,
        height: 24,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'transparent',
        color: 'var(--color-gray-900)',
        transition: 'transform 0.2s ease, background-color 0.2s ease, color 0.2s ease',
      },
      '&.Mui-expanded .MuiAccordionSummary-expandIconWrapper': {
        transform: 'rotate(180deg)',
        backgroundColor: 'transparent',
        color: 'var(--color-gray-900)',
      },
    },
  },
}

export const accordionDetailsCustomizations: Components<Theme>['MuiAccordionDetails'] = {
  styleOverrides: {
    root: {
      padding: '16px',
      border: 'none',
    },
  },
}

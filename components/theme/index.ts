'use client'

import { createTheme } from '@mui/material/styles'
import { componentCustomizations, paletteConfig } from './customizations'

declare module '@mui/material/styles' {
  interface Palette {
    brand: Palette['primary']
    gray: Palette['grey']
    green: Palette['success']
    red: Palette['error']
    yellow: Palette['warning']
  }

  interface PaletteOptions {
    brand?: PaletteOptions['primary']
    gray?: PaletteOptions['grey']
    green?: PaletteOptions['success']
    red?: PaletteOptions['error']
    yellow?: PaletteOptions['warning']
  }
}

declare module '@mui/material/Button' {
  interface ButtonPropsColorOverrides {
    brand: true
    green: true
    red: true
    gray: true
    yellow: true
  }
  interface ButtonPropsSizeOverrides {
    xLarge: true
  }
}

declare module '@mui/material/IconButton' {
  interface IconButtonPropsColorOverrides {
    brand: true
    green: true
    red: true
    gray: true
    yellow: true
  }
  interface IconButtonPropsSizeOverrides {
    xLarge: true
  }
}

declare module '@mui/material/InputBase' {
  interface InputBasePropsSizeOverrides {
    medium: true
    large: true
  }
}

declare module '@mui/material/TextField' {
  interface TextFieldPropsSizeOverrides {
    medium: true
    large: true
  }
}

declare module '@mui/material/Chip' {
  interface ChipPropsColorOverrides {
    green: true
    red: true
    gray: true
    yellow: true
  }
}

declare module '@mui/material/Select' {
  interface SelectPropsSizeOverrides {
    medium: true
    large: true
  }
}

const theme = createTheme({
  direction: 'rtl',
  typography: {
    fontFamily: 'IRANYekanX',
  },
  palette: paletteConfig,
  components: componentCustomizations,
})

export default theme

import type { PaletteColor, PaletteOptions } from '@mui/material';
import '@mui/material/styles';

declare module '@mui/material/styles' {
  interface Palette {
    tertiary: Partial<PaletteColor>;
  }

  interface PaletteOptions {
    tertiary?: Partial<PaletteColor>;
  }

  interface TypographyPropsColorOverrides {
    tertiary?: Partial<PaletteColor>;
  }

}
declare module '@mui/material/Button' {
  interface ButtonPropsColorOverrides {
    tertiary: true;
  }
  interface ButtonPropsVariantOverrides {
    icon: true;
    text: true;
    outlined: true;
    contained: true;
    square: true;
  }
}

declare module '@mui/material/Typography' {
  interface TypographyPropsColorOverrides {
    tertiary: true;
  }
}

export const palette: PaletteOptions = {
  primary: {
    main: '#164D8E',
    contrastText: '#FFF',
  },

  tertiary: {
    main: '#E9F9FF',
    contrastText: '#164D8E',
  },
};

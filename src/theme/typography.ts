
import type { Palette } from '@mui/material';
import type { PaletteColor, TypographyVariantsOptions } from '@mui/material/styles';

declare module '@mui/material/styles' {
  interface TypographyVariants {
    title01: React.CSSProperties;
    supportButton: React.CSSProperties;
  }

  interface TypographyPropsColorOverrides {
    accent2?: Partial<PaletteColor>;
    accent3?: Partial<PaletteColor>;
  }

  // allow configuration using `createTheme()`
  interface TypographyVariantsOptions {
    title01?: React.CSSProperties;
    supportButton?: React.CSSProperties;
  }
}

// Update the Typography's variant prop options
declare module '@mui/material/Typography' {
  interface TypographyPropsVariantOverrides {
    title01: true;
    supportButton: true;
  }
}

export const typography: TypographyVariantsOptions | ((palette: Palette) => TypographyVariantsOptions) = {
  fontSize: 16,
  supportButton: {
    fontSize: '0.875rem',
    fontWeight: 600,
    lineHeight: '120%',
    fontFamily: 'K2D, sans-serif',
    letterSpacing: '0rem',
    fontStyle: 'normal',
  },
  title01: {
    fontSize: '1rem',
    fontWeight: 700,
    lineHeight: 1.4,
    letterSpacing: '0rem',
    fontStyle: 'normal',
    fontFamily: 'K2D, sans-serif',
  },
};

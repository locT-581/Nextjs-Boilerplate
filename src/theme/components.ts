import type { Theme } from '@mui/material';
import type { Components, CssVarsTheme } from '@mui/material/styles';

export const components:
  | Components<Omit<Theme, 'components' | 'palette'> & CssVarsTheme>
  | undefined = {
    MuiCssBaseline: {
      styleOverrides: {
        '*': {
          fontFamily: 'inherit',
          color: 'inherit',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: ({ theme }) => ({
          ...theme.typography.supportButton,
          fontWeight: 600,
          textTransform: 'none',
          padding: theme.spacing('.75rem', 2),
          minHeight: 0,
          minWidth: 0,
          borderRadius: '.75rem',
        }),
        endIcon: ({ theme }) => ({
          marginLeft: theme.spacing(0.5),
        }),
      },
      defaultProps: {
        variant: 'contained',
        color: 'primary',
        loadingPosition: 'center',
      },
      variants: [
        {
          props: { variant: 'icon' },
          style: ({ theme }) => ({
            ...theme.typography.supportButton,
            textTransform: 'none',
            padding: theme.spacing(0),
            minWidth: 'unset',
            width: 'fit-content',
          }),
        },
      ],
    },
  };

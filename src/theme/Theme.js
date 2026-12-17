import { createTheme } from "@mui/material";

const ThemeLight = {
  background: {
    main: "#f1f1f1ff",
    paper: "#ababbbff",
    card: "#9696e5ff",
  },
  palette: {
    background: {
      paper: "#e5e5f7ff",
    },
  },
  components: {
    MuiAppBar: {
      styleOverrides: {
        root: {
          "--AppBar-background": "#6e7cf8ff",
        },
      },
    },
  },
};

const ThemeDark = {
  background: {
    main: "#232323",
    paper: "#3f3f45",
    card: "#2a2a53ff",
  },
  palette: {
    background: {
      paper: "#3a3a43ff",
    },
  },
  components: {
    MuiAppBar: {
      styleOverrides: {
        root: {
          "--AppBar-background": "#3a2a7fff",
        },
      },
    },
  },
};

const MODE = {
  LIGHT: 0,
  DARK: 1,
};

const theme = (mode) =>
  createTheme(mode === MODE.DARK ? ThemeDark : ThemeLight);

export { theme, MODE };

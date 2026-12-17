import { createTheme } from "@mui/material";

const ThemeLight = {
  background: {
    main: "#dddddd",
    paper: "#ababbbff",
    card: "#9696e5ff",
  },
};

const ThemeDark = {
  background: {
    main: "#232323",
    paper: "#3f3f45",
    card: "#2a2a53ff",
  },
};

const MODE = {
  LIGHT: 0,
  DARK: 1,
};

const theme = (mode) =>
  createTheme(mode === MODE.DARK ? ThemeDark : ThemeLight);

export { theme, MODE };

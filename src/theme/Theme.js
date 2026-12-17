import { createTheme } from "@mui/material";

const WHITE = "#FFFFFF";
const BLACK = "#000000";
const LIGHT_GRAY = "#DDDDDD";
const DARK_GRAY = "#232323";

const ThemeLight = {
  background: {
    main: LIGHT_GRAY,
    paper: "#696973",
    card: "#8f8fa5",
  },
  body: BLACK,
};

const ThemeDark = {
  background: {
    main: DARK_GRAY,
    paper: "#3f3f45",
    card: "#25252b",
  },
  body: WHITE,
};

const MODE = {
  LIGHT: 0,
  DARK: 1,
};

const theme = (mode) =>
  createTheme(mode === MODE.DARK ? ThemeDark : ThemeLight);

export { theme, MODE };

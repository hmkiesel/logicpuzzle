import {
  createTheme,
  Theme as MuiTheme,
  Palette,
  PaletteColor,
} from "@mui/material";
import "@mui/material/styles";

export interface Theme extends Omit<MuiTheme, "palette"> {
  background: {
    main: string;
    paper: string;
    card: string;
  };
  palette: Palette & {
    primary: PaletteColor & {
      text: string;
    };
    secondary: PaletteColor & {
      text: string;
    };
  };
}

declare module "@mui/material/styles" {
  interface Theme {
    background: {
      main: string;
      paper: string;
      card: string;
    };
    palette: Palette & {
      primary: PaletteColor & {
        text: string;
      };
      secondary: PaletteColor & {
        text: string;
      };
    };
  }
  interface ThemeOptions {
    background?: {
      main: string;
      paper: string;
      card: string;
    };
  }
}

const ThemeLight = {
  background: {
    main: "#f1f1f1ff",
    paper: "#cccce7ff",
    card: "#9696e5ff",
  },
  palette: {
    background: {
      paper: "#e5e5f7ff",
    },
    success: {
      main: "#93ef9bff",
      background: "#11793dff",
    },
    warning: {
      main: "#f7b53aff",
      background: "#ae6520ff",
    },
    error: {
      main: "#f9786fff",
      background: "#c13838ff",
    },
    primary: {
      main: "#2f40dcff",
      text: "#3a2a7fff",
      contrastText: "#000000ff",
    },
    secondary: {
      main: "#b36ef8ff",
      text: "#3b2d4aff",
      contrastText: "#000000ff",
    },
    text: {
      primary: "#000000ff",
      secondary: "#4f4f4fff",
    },
    action: {
      selected: "#b36ef866",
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
    MuiInputLabel: {
      styleOverrides: {
        root: {
          color: "#68478cff",
          "&.Mui-focused": {
            color: "#432863ff",
          },
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          "& .MuiOutlinedInput-notchedOutline": {
            borderColor: "#745298ff",
          },
          "&:hover .MuiOutlinedInput-notchedOutline": {
            borderColor: "#523a6fff",
          },
          "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
            borderColor: "#46305eff",
          },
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
      paper: "#313139ff",
    },
    success: {
      main: "#0d552aff",
      background: "#6bd477ff",
    },
    warning: {
      main: "#855000ff",
      background: "#f7b53aff",
    },
    error: {
      main: "#9c2820ff",
      background: "#f9786fff",
    },
    primary: {
      main: "#2f40dcff",
      text: "#6e7cf8ff",
      contrastText: "#ffffff",
    },
    secondary: {
      main: "#311b47ff",
      text: "#a07fc0ff",
      contrastText: "#ffffff",
    },
    text: {
      primary: "#ffffff",
      secondary: "#bfbfbfff",
    },
    action: {
      selected: "#b36ef866",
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
    MuiInputLabel: {
      styleOverrides: {
        root: {
          color: "#a07fc0ff",
          "&.Mui-focused": {
            color: "#772fbfff",
          },
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          "& .MuiOutlinedInput-notchedOutline": {
            borderColor: "#a07fc0ff",
          },
          "&:hover .MuiOutlinedInput-notchedOutline": {
            borderColor: "#8e60bcff",
          },
          "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
            borderColor: "#772fbfff",
          },
        },
      },
    },
  },
};

const MODE = {
  LIGHT: 0,
  DARK: 1,
};

const theme = (mode: number) =>
  createTheme(mode === MODE.DARK ? ThemeDark : ThemeLight);

export { theme, MODE };

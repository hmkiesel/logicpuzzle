import React from "react";
import "./App.css";
import { styled } from "@mui/material/styles";
import { useTheme } from "./theme/ThemeContext";
import { AppBar, Box, Button, Paper, Toolbar } from "@mui/material";
import Routing from "./Routing";

const Wrapper = styled("div", { name: "Game", slot: "wrapper" })((props) => ({
  background: props.theme.background.main,
  width: "100%",
  height: "100%",
  overflow: "auto",
  minWidth: "fit-content",
  color: props.theme.palette.getContrastText(props.theme.background.main),
}));

const Page = styled(Box)((props) => ({
  display: "flex",
  flexDirection: "row",
  minHeight: `calc(100% - ${props.theme.spacing(5)})`,
  width: "100%",
  minWidth: "fit-content",
  overflow: "scroll",
}));

const BackgroundPaper = styled(Paper, { name: "Game", slot: "background" })(
  ({ theme }) => ({
    display: "flex",
    flexDirection: "column",
    margin: theme.spacing(2),
    background: theme.palette.background.paper,
    minHeight: `calc(100% - ${theme.spacing(2).match(/\d+/) * 2}px)`,
    width: `calc(100% - ${theme.spacing(2).match(/\d+/) * 2}px)`,
    [theme.breakpoints.down("sm")]: {
      margin: 0,
      minHeight: "100%",
      width: "100%",
    },
  }),
);

const AppToolbar = styled(Toolbar, { name: "Game", slot: "toolbar" })(
  (props) => ({
    minHeight: `${props.theme.spacing(5)} !important`,
  }),
);

const Game = () => {
  const ThemeState = useTheme();
  return (
    <Wrapper>
      <AppBar position="static">
        <AppToolbar>
          <Button color="#ffff" onClick={() => ThemeState.toggle()}>
            {ThemeState.dark ? "Light Mode" : "Dark Mode"}
          </Button>
        </AppToolbar>
      </AppBar>
      <Page>
        <BackgroundPaper>
          <Routing />
        </BackgroundPaper>
      </Page>
    </Wrapper>
  );
};

export default Game;

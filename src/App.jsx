import React from "react";
import "./App.css";
import { styled } from "@mui/material/styles";
import { useTheme } from "./theme/ThemeContext";
import Board from "./components/Board";
import game1 from "./data/game1";
import { AppBar, Box, Button, Paper, Toolbar } from "@mui/material";

const Wrapper = styled("div", { name: "Game", slot: "wrapper" })((props) => ({
  background: props.theme.background.main,
  width: "100vw",
  height: "100vh",
  color: props.theme.palette.getContrastText(props.theme.background.main),
}));

const Page = styled(Box)((props) => ({
  display: "flex",
  flexDirection: "row",
  minHeight: `calc(100% - ${props.theme.spacing(5)})`,
  width: "100%",
  overflow: "scroll",
}));

const GameBoard = styled(Paper, { name: "Game", slot: "gameBoard" })(
  (props) => ({
    margin: props.theme.spacing(2),
    background: props.theme.palette.background.paper,
    minHeight: `calc(100% - ${props.theme.spacing(2).match(/\d+/) * 2}px)`,
    width: `calc(100% - ${props.theme.spacing(2).match(/\d+/) * 2}px)`,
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
        <GameBoard>
          <Board game={game1} />
        </GameBoard>
      </Page>
    </Wrapper>
  );
};

export default Game;

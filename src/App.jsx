import React from "react";
import "./App.css";
import { styled } from "@mui/material/styles";
import { useTheme } from "./theme/ThemeContext";
import Board from "./components/Board";
import game1 from "./data/game1";

const Wrapper = styled("div", { name: "Game", slot: "wrapper" })((props) => ({
  background: props.theme.background.main,
  width: "100vw",
  height: "100vh",
  color: props.theme.palette.getContrastText(props.theme.background.main),
}));

const Game = () => {
  const ThemeState = useTheme();
  return (
    <Wrapper>
      <div>
        <button onClick={() => ThemeState.toggle()}>
          {ThemeState.dark ? "Light Mode" : "Dark Mode"}
        </button>
      </div>
      <div className="game">
        <div className="game-board">
          <Board game={game1} />
        </div>
      </div>
    </Wrapper>
  );
};

export default Game;

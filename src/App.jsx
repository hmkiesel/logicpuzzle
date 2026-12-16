import React from "react";
import "./App.css";
import styled from "@emotion/styled";
import { useTheme } from "./theme/ThemeContext";
import Board from "./components/Board";

const Wrapper = styled("div")`
  background: ${(props) => props.theme.background.main};
  width: 100vw;
  height: 100vh;
  color: ${(props) => props.theme.body};
`;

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
          <Board />
        </div>
      </div>
    </Wrapper>
  );
};

export default Game;

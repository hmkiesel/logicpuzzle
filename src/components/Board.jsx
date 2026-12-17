import React, { useMemo } from "react";
import { styled } from "@mui/material/styles";
import BoardSegment from "./BoardSegment";
import HintList from "./HintList";
import { SQUARE_STATUS, REGION } from "./constants";
import { useState } from "react";
import { Paper } from "@mui/material";

const HintsPaper = styled(Paper, { name: "Board", slot: "hintsPaper" })(
  (props) => ({
    marginLeft: "50px",
    padding: "15px",
    maxWidth: "500px",
    minWidth: "350px",
    background: props.theme.background.paper,
    color: props.theme.palette.getContrastText(props.theme.background.paper),
  }),
);

const Board = (props) => {
  const [squares, setSquares] = useState(Array(25).fill(SQUARE_STATUS.NONE));
  const [squaresLeft, setSquaresLeft] = useState(
    Array(props.game.size).fill(SQUARE_STATUS.NONE),
  );
  const [squaresBottom, setSquaresBottom] = useState(
    Array(props.game.size).fill(SQUARE_STATUS.NONE),
  );
  const [lastClickedSquare, setLastClickedSquare] = useState(0);
  const [lastClickedRegion, setLastClickedRegion] = useState(REGION.CENTER);
  const [prevSquares, setPrevSquares] = useState(
    Array(props.game.size).fill(SQUARE_STATUS.NONE),
  );
  const [prevSquaresLeft, setPrevSquaresLeft] = useState(
    Array(props.game.size).fill(SQUARE_STATUS.NONE),
  );
  const [prevSquaresBottom, setPrevSquaresBottom] = useState(
    Array(props.game.size).fill(SQUARE_STATUS.NONE),
  );
  const [status, setStatus] = useState("");

  const solved = useMemo(() => {
    let solved = true;

    for (let i = 0; i < props.game.answers.length; i++) {
      let answer = props.game.answers[i];
      if (
        squares[answer[0]] !== SQUARE_STATUS.YES ||
        (squaresLeft[answer[1]] !== SQUARE_STATUS.YES &&
          squaresBottom[answer[2]] !== SQUARE_STATUS.YES) ||
        (squaresLeft[answer[1]] === SQUARE_STATUS.YES &&
          squaresBottom[answer[2]] === SQUARE_STATUS.NO) ||
        (squaresLeft[answer[1]] === SQUARE_STATUS.NO &&
          squaresBottom[answer[2]] === SQUARE_STATUS.YES)
      ) {
        solved = false;
        break;
      }
    }
    return solved;
  }, [squares, squaresLeft, squaresBottom, props.game.answers]);

  const handleClick = (i, region) => {
    let regionSquares,
      prevRegionSquares = [];

    switch (region) {
      case REGION.CENTER:
        regionSquares = [...squares];
        prevRegionSquares = [...prevSquares];
        break;
      case REGION.LEFT:
        regionSquares = [...squaresLeft];
        prevRegionSquares = [...prevSquaresLeft];
        break;
      case REGION.BOTTOM:
        regionSquares = [...squaresBottom];
        prevRegionSquares = [...prevSquaresBottom];
        break;
      default:
        break;
    }

    if (
      i === lastClickedSquare &&
      region === lastClickedRegion &&
      regionSquares[i] === SQUARE_STATUS.YES
    ) {
      prevRegionSquares[i] = (regionSquares[i] + 1) % 3;
      switch (region) {
        case REGION.CENTER:
          setSquares(prevRegionSquares);
          break;
        case REGION.LEFT:
          setSquaresLeft(prevRegionSquares);
          break;
        case REGION.BOTTOM:
          setSquaresBottom(prevRegionSquares);
          break;
        default:
          break;
      }
      setStatus("");
      return;
    }
    const LastSquares = [...regionSquares];

    regionSquares[i] = (regionSquares[i] + 1) % 3;

    if (regionSquares[i] === SQUARE_STATUS.YES) {
      let otherGreen = false;
      let startRow = Math.floor(i / 5) * 5;

      for (let k = startRow; k < startRow + 5; k++) {
        if (k !== i && regionSquares[k] === SQUARE_STATUS.NONE) {
          regionSquares[k] = SQUARE_STATUS.NO;
        } else if (k !== i && regionSquares[k] === SQUARE_STATUS.YES) {
          otherGreen = true;
        }
      }

      if (!otherGreen) {
        let offset = i - startRow;
        for (let j = 0; j < 5; j++) {
          let k = j * 5 + offset;
          if (k !== i && regionSquares[k] === SQUARE_STATUS.NONE) {
            regionSquares[k] = SQUARE_STATUS.NO;
          } else if (k !== i && regionSquares[k] === SQUARE_STATUS.YES) {
            otherGreen = true;
          }
        }
      }

      if (otherGreen) {
        let status =
          "only one square can be selected in each row/column. Unselect the previously selected square before setting a new one.";
        setStatus(status);
        return;
      }
    }
    switch (region) {
      case REGION.CENTER:
        setSquares(regionSquares);
        setPrevSquares(LastSquares);
        break;
      case REGION.LEFT:
        setSquaresLeft(regionSquares);
        setPrevSquaresLeft(LastSquares);
        break;
      case REGION.BOTTOM:
        setSquaresBottom(regionSquares);
        setPrevSquaresBottom(LastSquares);
        break;
      default:
        break;
    }
    setLastClickedSquare(i);
    setLastClickedRegion(region);
    setStatus("");
  };

  const clearBoard = () => {
    setLastClickedRegion();
    setPrevSquares([...squares]);
    setPrevSquaresLeft([...squaresLeft]);
    setPrevSquaresBottom([...squaresBottom]);
    setSquares(Array(props.game.size).fill(SQUARE_STATUS.NONE));
    setSquaresBottom(Array(props.game.size).fill(SQUARE_STATUS.NONE));
    setSquaresLeft(Array(props.game.size).fill(SQUARE_STATUS.NONE));
    setLastClickedRegion(null);
  };

  const undoBoard = () => {
    switch (lastClickedRegion) {
      case REGION.CENTER:
        setSquares([...prevSquares]);
        break;
      case REGION.LEFT:
        setSquaresLeft([...prevSquaresLeft]);
        break;
      case REGION.BOTTOM:
        setSquaresBottom([...prevSquaresBottom]);
        break;
      default:
        setSquares([...prevSquares]);
        setSquaresLeft([...prevSquaresLeft]);
        setSquaresBottom([...prevSquaresBottom]);
    }
  };

  const renderTopLabels = () => {
    var labelList = [];
    labelList.push(<div className="label grid side" />);
    for (let i = 0; i < props.game.topLabels.length; i++) {
      labelList.push(
        <span className="label grid top">{props.game.topLabels[i]}</span>,
      );
    }

    return <div className="topLabels">{labelList}</div>;
  };

  const renderSideLabels = () => {
    var labelList = [];
    for (let i = 0; i < props.game.sideLabels.length; i++) {
      labelList.push(
        <span className="label grid side">{props.game.sideLabels[i]}</span>,
      );
    }

    return <div className="sideLabels">{labelList}</div>;
  };

  return (
    <div className="gameBox">
      <div>
        <button onClick={clearBoard}>clear</button>
        <button onClick={undoBoard}>undo</button>
      </div>
      <div className="gameList">
        <div>
          {renderTopLabels()}
          <div className="rows">
            {renderSideLabels()}
            <div>
              <BoardSegment
                region={REGION.CENTER}
                squares={squares}
                onClick={handleClick}
              />
              <BoardSegment
                region={REGION.BOTTOM}
                squares={squaresBottom}
                onClick={handleClick}
              />
            </div>
            <BoardSegment
              region={REGION.LEFT}
              squares={squaresLeft}
              onClick={handleClick}
            />
          </div>
        </div>
        <HintsPaper>
          <div className="hints">
            <span>Hints:</span>
            <HintList list={props.game.hints} />
          </div>

          <div className={solved ? "CorrectText" : ""}>
            <span>{solved ? "Solution Correct!" : ""}</span>
          </div>

          <div className="errorText">{status}</div>
        </HintsPaper>
      </div>
    </div>
  );
};

export default Board;

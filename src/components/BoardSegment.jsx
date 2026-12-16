import React, { useMemo } from "react";
import Square from "./Square";
import { SQUARE_STATUS } from "./constants";

const BoardSegment = (props) => {
  const renderSquare = (i, region) => {
    let square = props.squares[i];

    return (
      <Square
        value={
          square === SQUARE_STATUS.YES
            ? "green"
            : square === SQUARE_STATUS.NO
              ? "red"
              : "white"
        }
        onClick={() => props.onClick(i, region)}
      />
    );
  };

  const rows = useMemo(() => {
    const rows = [];
    const gridSize = Math.sqrt(props.squares.length);
    for (let i = 0; i < gridSize; i++) {
      const cols = [];
      for (let j = 0; j < gridSize; j++) {
        cols.push(renderSquare(i * gridSize + j, props.region));
      }
      rows.push(<div className="board-row">{cols}</div>);
    }
    return rows;
  }, [props.squares]);

  return <div className="SquareSegment">{rows}</div>;
};

export default BoardSegment;

import React from "react";
import { styled } from "@mui/material/styles";

const SquareButton = styled("button", { name: "Square", slot: "button" })(
  ({ theme, color }) => ({
    border: "1px solid #999",
    float: "left",
    lineHeight: "34px",
    height: "34px",
    width: "34px",
    padding: 0,
    textAlign: "center",
    background:
      color === "green" ? "#30d320" : color === "red" ? "#d10000" : color,
    [theme.breakpoints.down("sm")]: {
      lineHeight: "24px",
      height: "24px",
      width: "24px",
    },
  }),
);

const Square = ({ onClick, value }) => {
  return <SquareButton color={value} onClick={onClick}></SquareButton>;
};

export default Square;

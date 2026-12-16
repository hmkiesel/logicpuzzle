import React from "react";
import { styled } from "@mui/material/styles";

const Hint = styled("li")((props) => ({
  listStyleType: "none",
  margin: "5px 0px",
  padding: "5px 10px",
  background: props.theme.background.card,
}));

const HintList = ({ list }) => (
  <ul>
    {list.map((item) => (
      <Hint key={item}>{item}</Hint>
    ))}
  </ul>
);

export default HintList;

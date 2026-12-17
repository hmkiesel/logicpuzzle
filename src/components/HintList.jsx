import React from "react";
import { styled } from "@mui/material/styles";

const HintItem = styled("li", { name: "HintList", slot: "hintItem" })(
  (props) => ({
    listStyleType: "none",
    margin: "5px 0px",
    padding: "5px 10px",
    background: props.theme.background.card,
    color: props.theme.palette.getContrastText(props.theme.background.card),
  }),
);

const HintList = ({ list }) => (
  <ul>
    {list.map((item) => (
      <HintItem key={item}>{item}</HintItem>
    ))}
  </ul>
);

export default HintList;

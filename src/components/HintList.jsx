import React from "react";
import styled from "@emotion/styled";

const Hint = styled("li")`
  list-style-type: none;
  margin: 5px 0px;
  padding: 5px 10px;
  background: ${(props) => props.theme.background.card};
`;

const HintList = ({ list }) => (
  <ul>
    {list.map((item) => (
      <Hint key={item}>{item}</Hint>
    ))}
  </ul>
);

export default HintList;

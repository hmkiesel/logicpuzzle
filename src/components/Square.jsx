import React from "react";
const Square = ({ onClick, value }) => {
  return <button className={"square grid " + value} onClick={onClick}></button>;
};

export default Square;

import React from "react";
import LeftText from "./LeftText";
import Arrow from "./Arrow";

function  LeftContent() {
  return (
    <>
      <div className="flex flex-col justify-between h-full w-1/3">
        <LeftText/>
        <Arrow/>
      </div>
    </>
  );
}

export default LeftContent;

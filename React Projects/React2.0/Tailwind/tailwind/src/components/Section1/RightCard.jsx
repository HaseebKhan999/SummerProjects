import React from "react";
import RightCardContent from "./RightCardContent";

function RightCard({img,tag,status,id}) {
  return (
    <>
      <div className="shrink-0 h-full w-80 relative overflow-hidden rounded-4xl">
        <img
          className="h-full w-full object-cover opacity-80 brightness-80 "
          src={img}
          alt="Person"
        />
        <RightCardContent tag={tag} status={status} id={id}/>
        
      </div>
    </>
  );
}

export default RightCard;

import React, { useState } from "react";

const App = () => {

  const [num , setNum] = useState(10);

  const btnclick = ()=>
  {
      setNum(prev=>(prev+1));
      setNum(prev=>(prev+1));    //Batch Update. If we write it using simple method it wont work properly it will increment 
      setNum(prev=>(prev+1));    //one time
  }

  return (
    <>
      <div>
        <h1>{num}</h1>
        <button onClick={btnclick}>Click</button>
      </div>
    </>
  );
};

export default App;

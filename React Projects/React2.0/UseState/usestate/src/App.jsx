import React, { useState } from "react";
import { Plus } from "lucide-react";
import { Minus } from "lucide-react";

function App() {
  const [count, setCount] = useState(0);
  function increase() {
    setCount(count + 1);
  }
  function decrease() {
    setCount(count - 1);
  }

  return (
    <>
      <div className="flex flex-col items-center gap-3 bg-purple-400 justify-center w-full h-screen  ">
        <h1 className="bg-gray-900 text-5xl text-white rounded-2xl p-3">{count}</h1>
        <div className="flex gap-2.5">
        <button onClick={increase} className="bg bg-green-500 p-2 rounded-2xl text-amber-50">
          <Plus />
        </button>
        <button onClick={decrease} className="bg bg-red-500 p-2 rounded-2xl text-amber-50">
          <Minus />
        </button>
        </div>
      </div>
    </>
  );
}

export default App;

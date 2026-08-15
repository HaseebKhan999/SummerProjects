import { useEffect, useState } from "react";

function Clock() {
  const [time, setTime] = useState(new Date().toLocaleTimeString());
  const [show, setShow] = useState(true);

  useEffect(() => {
    
    if(!show){
        return;
    }

    const intervalId =setInterval(() =>
      //Executed by browser
      {
        setTime(new Date().toLocaleTimeString());
        console.log("HI");
      }, 1000);

      return ()=> //React will return this only when it determines value of the dependency variable is going to change
      {
        clearInterval(intervalId);
      }
  }, [show]);

  return (
    <>
      <button onClick={()=>setShow(!show)}>{show? 'hide':'show'}</button>
      {
        show && <h1>Current Time: {time}</h1>
      }
    </>
  );
}

export default Clock;

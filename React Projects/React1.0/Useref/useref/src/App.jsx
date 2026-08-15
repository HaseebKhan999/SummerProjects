

//Stop Watch: start stop reset

import { useRef, useState } from "react";

function App(){
    
    const[time,setTime]=useState(0);
    // let IntervalId=null; If we use this approach at each rerender the Id will be initialzed as Null so 
    // We wont have the intervalId of the previous setinterval session so it wont stop properly

    //To avoid this from happening we use UseRef Hook
    const intervalId=useRef(null);  //Stores the value of variable across rerenders. Means value wont
                                    //change after each rerender. Created only once.

    function handleStart(){
        

        if(intervalId.current!=null)
        {
            return;
        }
        intervalId.current=setInterval(()=>{
            setTime(time=>time+1) //This time expression is used because the function will constantly
        },1000);                  //picking up value of time=0 and keep adding 0 to 1. This expression
                                  //allows it to pick the latest value of time
        
    }

    function handleStop()
    {
        clearInterval(intervalId.current);
        intervalId.current=null; 
    }

    function handleReset()
    {
        clearInterval(intervalId.current);
        intervalId.current=null;  
        setTime(0);
    }
   return(
    <>
    <h1>StopWatch: {time}</h1>
    <div>
        <button onClick={handleStart}>Start</button>
        <button onClick={handleStop}>Stop</button>
        <button onClick={handleReset}>Reset</button>
    </div>
    </>
   ) 
}

export default App;
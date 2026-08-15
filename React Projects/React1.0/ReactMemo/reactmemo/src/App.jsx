import { useState,useCallback } from "react";
import Sum from "../Sum";
import { useMemo } from "react";
import Post from "./Post";


function App()
{
  const [count,setCount] = useState(0);
  const [number,setNumber] = useState(10000);



  /*
    Under Some Scenarios when the number is very large the prime calculation logic cause the Ui to be laggy 
    Since we dont need this function to be performed again and again we use a usememo hook

  function calculatePrime()
  {
    let total=0;
    if(number>1)
    {
      total++;
    }

    for(let i=3;i<=number;i++)
    {
      total++;
      for(let j=2;j<i;j++)
      {
        if(i%j==0)
        {
          total--;
          break;
        }
      }
    }
    return total;
  }
  */
  
  //useCallBack
  const handleClick=useCallback(()=>
  {
    console.log("Handle Click", count)
  },[count])

  //Usememo
  const prime=useMemo(()=>
  {
    let total=0;
    if(number>1)
    {
      total++;
    }

    for(let i=3;i<=number;i++)
    {
      total++;
      for(let j=2;j<i;j++)
      {
        if(i%j==0)
        {
          total--;
          break;
        }
      }
    }
    return total;
  },[number])

  const obj=useMemo(()=>{
    return {name: "Haseeb" , age:20};
  },[])


  console.log("app");
  return(
    <>
    <h1>Counter: {count}</h1>
    <button onClick={()=>setCount(count+1)}>Increment</button> {/*Whenever count is incremented the sum also is rerendered altho it doesnot
                                                      change*/}
    <h2>Your Current Number: {number}</h2>
    <button onClick={()=>setNumber(number+100)}>Increment the number</button>
    <h3>Total Prime Numbers: {prime}</h3>
    <button onClick={handleClick}>Click</button>
    <Sum number={number}></Sum>
    {/*<Post value={{name:"Rohit",age:20}}></Post> 
    If we pass the props like this the prop passed each time will be a new object with its own memory occupation but as
    we rerender post is rerendered again and again causing extra memory useage so we use usememo hook for it
    */}
    <Post value={obj}></Post>
    </>
    
  )
}

export default App;
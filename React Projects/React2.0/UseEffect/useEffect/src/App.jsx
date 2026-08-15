import React, { useEffect,useState } from 'react'

const App = () => {
  
  const [a, setA] = useState(0);
  const [b, setB] = useState(100);

  function aChange ()
  {
    console.log ('A ki value changed');
  }
  function bChange ()
  {
    console.log ('B ki value changed');
  }


  useEffect(()=>
  { 
    console.log("UseEffect is running...")
  },[a])
  
  return (
    <>
      <h1>{a}</h1> 
      <h1>{b}</h1> 
      <button onClick={()=>{
        setA(a+1);
        }}>A</button>

      <button onClick={()=>{
        setB(b-1);
        }}>B</button>
    </>
  )
}

export default App

import React from 'react'
import { useState } from 'react';

function App  () {

  const [title, setTitle] = useState("");

  const SubmitHandler = (e) => {

    e.preventDefault();
    console.log("Form Submitted");
    setTitle(""); 
  }
  return (
    <>
      <form onSubmit={(e)=>{
        SubmitHandler(e);
      }}>
        <input 
        type="text" 
        placeholder='Enter your Name' 
        onChange={(e)=>{
          setTitle0(e.target.value)
        }}
        value={title}
        />
        <button>Submit</button>
      </form>  
    </>
  )
}

export default App

import React from 'react'

function App  () {

  const SubmitHandler = (e) => {

    e.preventDefault();
    console.log("Form Submitted")
  }
  return (
    <>
      <form onSubmit={(e)=>{
        SubmitHandler(e);
      }}>
        <input type="text" placeholder='Enter your Name' />
        <button>Submit</button>
      </form>  
    </>
  )
}

export default App

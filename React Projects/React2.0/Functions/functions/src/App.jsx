import React from 'react'

function App(){




  return (
    <>
    <div onWheel={(e)=>
      {
        console.log(`Page scrolling at speed ${e.deltaY}`)
      }
    }>
     <div className="page1"></div>
     <div className="page2"></div>
     <div className="page3"></div>
     </div>
    </>

  )
}

export default App

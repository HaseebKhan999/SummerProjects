import React from 'react'
import Card from './components/Card'
import { jobsData } from './Job'
function App () {
  return (
    <>
    <div className="parent">
    {
      jobsData.map((job)=>
      (
        <Card key={job.id} {...job}/>
      ))
    }
    </div>
    </>
  )
}

export default App

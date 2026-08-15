import React from 'react'
import NavBar from './NavBar'
import Page1Content from './Page1Content'

function Section1({testimonials}){
  return (
    <>
      <div className='h-screen w-full '>
        <NavBar/>
        <Page1Content testimonials={testimonials}/>
      </div>
    </>
  )
}

export default Section1

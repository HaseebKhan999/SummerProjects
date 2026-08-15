import React from 'react'
import LeftContent from './LeftContent'
import RightContent from './RightContent'
function Page1Content({testimonials}){
  return (
    <>
     <div className='py-10 pb-20 pt-6 flex justify-between gap-10 items-center px-18 h-[90vh] '>
        <LeftContent/>
        <RightContent testimonials={testimonials}/>
     </div>
    </>
  )
}

export default Page1Content

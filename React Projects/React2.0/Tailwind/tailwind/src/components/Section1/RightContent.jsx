import React from 'react'
import RightCard from './RightCard'


function RightContent({testimonials}){
  return (
    <>
      <div id="right" className='overflow-x-auto flex flex-nowrap gap-10 h-full w-2/3 p-6'>
        {
          testimonials.map((test)=>(
            <RightCard key={test.id} img={test.image} tag={test.quote} status={test.status} id={test.id}/>
          ))
        }
      </div>
    </>
  )
}

export default RightContent

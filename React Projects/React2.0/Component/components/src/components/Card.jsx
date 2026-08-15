import React from 'react'

function Card (values){
  return (
    <>
      <div className='card'>
        <img src={values.img} alt="avatar" />
        <h1>{values.name}</h1>
        <p>{values.description}</p>
        <button>View Profile</button>
      </div>
    </>
  )
}

export default Card

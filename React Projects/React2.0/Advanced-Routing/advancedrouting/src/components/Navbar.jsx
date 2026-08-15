import React from 'react'
import { Link } from 'react-router-dom'
const Navbar = () => {
  return (
    <div className='flex py-4 px-8 bg-cyan-800 justify-between items-center'>
      <h2 className='text-xl font-bold'>Khanians</h2>
      <div className='flex gap-10'>
        <Link to='/'className='text-lg font-medium' >Home</Link>
        <Link className='text-lg font-medium' to="/about">About</Link>
        <Link className='text-lg font-medium' to="/courses">Courses</Link>
        <Link className='text-lg font-medium' to="/product">Product</Link>
      </div>
    </div>
  )
}

export default Navbar

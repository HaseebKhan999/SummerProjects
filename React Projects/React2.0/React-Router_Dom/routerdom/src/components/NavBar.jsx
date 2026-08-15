import React from 'react'
import { Link } from 'react-router-dom'


const NavBar = () => {
  return (
    <div>
      <div className='nav'>
        <h3>Sheryians</h3>
        <div>
          <Link to='/'>Home</Link>
          <Link to='/about' >About</Link>
          <Link to='/contact'>Contact</Link>
          <Link to='/products'>Products</Link>
        </div>
      </div>
    </div>
  )
}

export default NavBar

import React from 'react'
import Nav2 from './Nav2'
import { useContext } from 'react'
import { ThemeDataContext } from '../context/Themecontext'
import Button from './Button'

const Navbar = () => {
  
    const [theme]=useContext(ThemeDataContext);
    return (

    
    <div>
      <div className={`${theme} nav`}> 
        <h2>Sheriyans</h2>
        <Nav2/>
      </div>
      <Button/>
    </div>
  )
}

export default Navbar

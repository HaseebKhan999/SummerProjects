import React from 'react'
import { useContext } from 'react'
import { ThemeDataContext } from '../context/Themecontext'

const Nav2 = () => {
    
    const [theme,setTheme]=useContext(ThemeDataContext);
  
    return (
    <div className='nav2'>
      <h2>Home</h2>
      <h2>About</h2>
      <h2>Contact</h2>
      <h2>Services</h2>
      <h4>{theme}</h4>
    </div>
  )
}

export default Nav2

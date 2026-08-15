import React from 'react'
import { useContext } from 'react'
import { ThemeDataContext } from '../context/Themecontext'

const Button = () => {
  

    const[theme,setTheme]=useContext(ThemeDataContext);
    const changeTheme = () =>
    {
        if(theme=='Dark')
        {
            setTheme("Light");
        }
        else
        {
            setTheme("Dark")
        }
    }
  
    return (
    <div>
        <button onClick={changeTheme}>Change Theme: {theme}</button>
    </div>
  )
}

export default Button

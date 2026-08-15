import React from 'react'

const NavBar = (props) => {
  
    console.log(props)
    return (
    <div>
        <button onClick={()=>{
            props.setTheme('Dark')
        }}>Change Theme</button>
    </div>
  )
}

export default NavBar

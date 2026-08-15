import React from 'react'
import Card from './components/Card'

function App(){

  return (
    <>
    <div className='parent'>
      <Card name="Haseeb Khan" img="https://cdn.pixabay.com/photo/2023/02/09/17/02/owl-7779315_1280.jpg" description="Hi I am Khan" />
      <Card name="Abdullah Khan" img="https://cdn.pixabay.com/photo/2026/07/21/17/39/17-39-16-974_1280.jpg" description="Hi I am Abdullah" />
    </div>
    </>
  )
}

export default App

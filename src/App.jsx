import { useState } from 'react'
import Middle from './middle';
import './App.css'

function App() {
  
  return (
    <>
    <div className='box text-center p-4  rounded-lg shadow-lg h-[70vw] w-1/2 mx-5 mt-3   '>
      <h1>TO-DO-LIST</h1>
      <Middle/>
      </div>
    </>
  )
}

export default App;

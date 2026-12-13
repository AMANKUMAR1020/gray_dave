import { useState } from 'react'
import { Routes } from 'react-router-dom'
import Dashboard from './app/Dashboard'
import Navbar from './app/Navbar'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className=' bg-slate-100 p-0 m-0 w-full '>
      <div className=' flex flex-row text-black'>
        <Navbar/>
        <Dashboard/>
      </div>
      
    </div>
  )
}

export default App

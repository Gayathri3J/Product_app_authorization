import React from 'react'
import Home from './components/Home'
import Login from './components/Login'
import Add from './components/Add'
import Nav from './components/Nav'
import { Routes,Route } from 'react-router-dom'


const App = () => {
  return (
    <div>
       <Nav/>
       
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/add" element={<Add />} />
    
        </Routes>
      
      
      
    
    </div>
  )
}

export default App

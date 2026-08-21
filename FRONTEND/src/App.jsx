import { useState } from 'react'
import { Routes,Route } from 'react-router'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Homepage from './pages/homepage';
import Signup from './pages/signup';
import Login from './pages/login'

function App() {
  return(<> 
  <Routes>
    <Route path='/' element={<Homepage></Homepage>}></Route>
    <Route path='/login' element={<Login></Login>}></Route>
    <Route path='/signup' element={<Signup></Signup>}></Route>
  </Routes>  
  </>)
}

export default App

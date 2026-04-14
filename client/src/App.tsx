import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Landing from './pages/Landing'
import SignUp from './pages/SignUp'
import Dashboard from './pages/Dashboard'
import Profile from './pages/Profile'
import Login from './pages/Login'
import Navbar from './components/Navbar'

export default function App() {
  return (
    <>
    <Navbar/>
    <Routes>
     <Route path='/' element={<Landing/>}/>
     <Route path='/signup' element={<SignUp/>}/>
     <Route path='/login' element={<Login/>}/>
     <Route path='/dashboard' element={<Dashboard/>}/>
     <Route path='/username' element={<Profile/>}/>

    </Routes>
    
    </>
  )
}

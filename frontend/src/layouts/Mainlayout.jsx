
import React from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from '../components/navbar/Navbar'
import Home from "../pages/Home"
const Mainlayout = () => {
  return (
    <div>
     <Navbar />
    <Home/>
     {/* outlet navbar ke saari navigation  outlet smbhalega naaki app.jsx */}
     <Outlet />
    </div>
  )
}

export default Mainlayout


// main layout me navbar home saari services podcast isme aayega








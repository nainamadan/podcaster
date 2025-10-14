import React from 'react'
import Navbar from '../components/navbar/Navbar'
import { Outlet } from 'react-router-dom'
import AudioPlayer from '../components/Audioplayer/AudioPlayer'
const Mainlayout = (props) => {
  return (
    <div className='relative'>
      <Navbar/>
      {/* outlet isliye use krte h kyuki navbar ki jo bh navigation hogi vo outlet smbhalega app.jsx nhi */}
<main>
  <Outlet/>
</main>
<div className='fixed bottom-0 left-0 w-full'><AudioPlayer /></div>
    </div>
  )
}

export default Mainlayout


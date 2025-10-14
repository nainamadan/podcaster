import React from 'react'
// import axios from 'axios'
import Errorpage from './Errorpage'
import Header from '../components/Profile/Header'
import { useSelector } from 'react-redux'
import Yourpodcast from '../components/Profile/Yourpodcast'
const Profile = () => {
    const isloggedin=useSelector((state)=>state.auth.isloggedin)
  return (
    <div>
    {isloggedin?<>
    <Header />
    <Yourpodcast/>
    </>:
    <Errorpage/>}
    </div>
  )
}

export default Profile

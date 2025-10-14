import React from 'react'
import { Outlet } from 'react-router-dom'

const Authlayout = (props) => {
  return (
    <div>
     <Outlet/>
    </div>
  )
}

export default Authlayout

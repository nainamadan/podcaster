import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Mainlayout from './layouts/Mainlayout'
import Home from './pages/Home'

const App = () => {
  return (
    <Routes>
      {/* Main layout with nested routes */}
      <Route path="/" element={<Mainlayout />}>
        <Route index element={<Home />} />
        {/* You can add more nested routes here later */}
      </Route>
    </Routes>
//     <div className="bg-red-500 text-white p-4">
//   Tailwind Test
// </div>

  )
}

export default App

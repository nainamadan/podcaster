import React from 'react'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import {useDispatch} from 'react-redux'
import { playerActions } from '../../store/player'
const PodcastCard = ({ item }) => {
  const dispatch= useDispatch();
  const isloggedin = useSelector((state) => state.auth.isloggedin)
const handleplay=(e)=>{
 if(isloggedin){
   e.preventDefault();
  // state change
  dispatch(playerActions.setdiv())
  dispatch(playerActions.changeimage(`http://localhost:1000/${item.frontImage}`))
  dispatch(playerActions.changesong(`http://localhost:1000/${item.audioFile}`))
 }
}
  return (
    <div className="border p-4 rounded-lg shadow hover:shadow-lg transition">
      {/* Outer clickable area */}
      <Link to={`/desc/${item._id}`} className="block">
        <img
          src={`http://localhost:1000/${item.frontImage}`}
          alt={item.title}
          className="w-full h-40 object-cover rounded-md mb-2"
        />
        <h2 className="font-semibold text-lg">{item.title.slice(0, 20)}</h2>
        <p className="text-gray-600 text-xl">{item.desc.slice(0, 50)}</p>
        <div className="mt-2 bg-orange-100 text-center rounded-full py-2 border-orange-700">
          {item.category.categoryName}
        </div>
      </Link>

      {/* Separate Play Now button, NOT nested inside another Link */}
      <div className="mt-4">
        <Link
          to={isloggedin ? "#" : "/signup"}
          className="bg-green-900 text-white px-3 py-3 rounded flex items-center justify-center font-bold text-xl"
          onClick={handleplay}
        >
          Play Now
        </Link>
      </div>
    </div>
  )
}

export default PodcastCard

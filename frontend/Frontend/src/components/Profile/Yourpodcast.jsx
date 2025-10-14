
import React, { useEffect, useState } from 'react'
import axios from 'axios'
import PodcastCard from '../PodcastCard/PodcastCard'
import {Link} from 'react-router-dom'
const Yourpodcast = () => {
   const [podcast, setpodcast] = useState([])
    useEffect(() => {
    const fetch = async () => {
      try {
        const resp = await axios.get("http://localhost:1000/api/v1/getuser-podcasts",{withCredentials:true})
        setpodcast(resp.data.data)
      } catch (err) {
        console.error("Error fetching podcasts:", err)
      }
    }
    fetch()
  }, [])
  return (
    <div className='px-3 py-3 mt-3'>
    <div className='flex  items-center justify-between'>
      <h1  className="text-3xl md:text-4xl lg:text-5xl font-semibold ">Your Podcast</h1>
      <Link to='/add-podcast' className='bg-black text-white rounded px-5 py-2 font-semibold hover:shadow-md hover:shadow-gray-500 transition duration-300 mr-5'>Add Podcast</Link>
    </div>
 <div className="w-full  mt-4 px-4 lg:px-12 py-4 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
      {podcast.length > 0 ? (
        podcast.map((item, i) => <PodcastCard key={i} item={item} />)
      ) : (
        <p>No podcasts found.</p>
      )}
    </div>
    </div>
  )
}

export default Yourpodcast

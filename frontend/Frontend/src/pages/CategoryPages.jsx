import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useParams } from 'react-router-dom'
import PodcastCard from '../components/PodcastCard/PodcastCard'
const CategoryPages = (props) => {
    const [podcast, setpodcast] = useState([])
const {cat}=useParams();
  useEffect(() => {
    const fetch = async () => {
      try {
        const resp = await axios.get(`http://localhost:1000/api/v1/category/${cat}`,{withCredentials:true})
        setpodcast(resp.data.data)
      } catch (err) {
        console.error("Error fetching podcasts:", err)
      }
    }
    fetch()
  }, [])
  return (
    <div>
    <h1>{cat}</h1>
     <div className="w-full px-4 lg:px-12 py-4 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
      {podcast.length > 0 ? (
        podcast.map((item, i) => <PodcastCard key={i} item={item} />)
      ) : (
        <p>No podcasts found.</p>
      )}
    </div>
    </div>
  )
}

export default CategoryPages

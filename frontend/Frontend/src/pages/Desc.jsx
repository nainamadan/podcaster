import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useParams } from 'react-router-dom'
const Desc = (props) => {
  
  const {id}=useParams();
   const [podcast, setpodcast] = useState([])

  useEffect(() => {
    const fetch = async () => {
      try {
        const resp = await axios.get(`http://localhost:1000/api/v1/get-podcast/${id}`,{withCredentials:true})
        setpodcast(resp.data.data)
      } catch (err) {
        console.error("Error fetching podcasts:", err)
      }
    }
    fetch()
  }, [])
  return (
    <div className=' px-4 lg:px-12 py-4 h-auto flex flex-col md:flex-row gap-4'>
      {podcast&&(
        <>
        <div className='w-2/6 flex items-center justify-center md:justify-start md:items-start'>
          <img src={`http://localhost:1000/${podcast.frontImage}`} alt="" className='rounded w-full object-cover h-[50vh]' />
          </div>
          <div className='w-4/6'> 
          <div className='text-4xl font-semibold ml-4'>{podcast.title}
            </div>
            <h1 className='mt-3 ml-4'>{podcast.desc}</h1>
           
            </div>
          </>
      )}
    </div>
  )
}

export default Desc

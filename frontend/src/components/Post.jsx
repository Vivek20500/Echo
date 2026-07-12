import React, { useState, useEffect } from 'react'
import axios from "axios"
import { useParams, Link } from 'react-router-dom'
import { Right, Left } from './subcomponents/SideBox'
import Header from './subcomponents/Header'
import { useNavigate } from 'react-router-dom'
import Luckybutton from './subcomponents/Luckybutton'


function Post() {
  const navigate = useNavigate()
  const [thePost, setThePost] = useState(null)
  const [likeExist, setLikeExist] = useState(false)

  const apiURL = import.meta.env.VITE_API_URL

  const { id } = useParams()
  const [details, setDetails] = useState("")
  const [fakeLikes, setFakeLikes] = useState(0)


  const formatTimeInIst = (time) => {
    if (!time) {
      return "-"
    }

    return new Intl.DateTimeFormat('en-GB', {
      dateStyle: 'short',
      timeStyle: 'short',
      hour12: true,
      timeZone: 'Asia/Kolkata'
    }).format(new Date(time))
  }

  const fetchDetails = async () => {
    const token = localStorage.getItem("token");
    const response = await axios.get(`${apiURL}/viewpost/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
    setFakeLikes(response.data.post.likes)
    if (response.data.likeExist) {
      setFakeLikes(response.data.post.likes)
      setLikeExist(true)
    }
    setThePost(response.data.post)
  }


  const onLiked = async () => {
    const token = localStorage.getItem("token");
    if (likeExist) {
      setLikeExist(false)
      setFakeLikes(fakeLikes - 1)
      await axios.post(`${apiURL}/unlike/${id}`, {}, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })
    } else {
      setLikeExist(true)
      setFakeLikes(fakeLikes + 1)
      await axios.post(`${apiURL}/like/${id}`, {}, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })
    }
  }

  useEffect(() => {
    fetchDetails()
  }, [id])



  return (
    <>
      <Header />
      <div className="page-enter min-h-screen flex flex-col gap-4 p-4 lg:grid lg:grid-cols-[180px_1fr_300px]">

        <div>
          <Left />
        </div>

        <div className="overflow-hidden rounded-lg glass-panel">

          <Luckybutton/>

          <div className="space-y-5 p-5">

            <div>
              <Link
                to={`/user/${thePost?.userid}`}
                className="font-medium text-slate-300 underline-offset-4 transition hover:text-white hover:underline"
              >
                {thePost?.userName}
              </Link>

              <p className="mt-1 text-sm text-slate-500">
                {thePost?.email}
              </p>
            </div>

            <div>
              <h1 className="text-2xl font-semibold text-white">
                {thePost?.title}
              </h1>
              <p className='mt-3 leading-7 text-slate-200'>{thePost?.talk}</p>
            </div>

            <div className="flex flex-wrap gap-6 border-y border-slate-800 py-4 text-sm text-slate-400">
              <span>{fakeLikes} Likes</span>
              <span>{thePost?.views} Views</span>
              <span>{formatTimeInIst(thePost?.time)}</span>
            </div>

            <button
              onClick={onLiked}
              className={`rounded-md px-5 py-2 text-sm font-medium transition ${likeExist
                ? "primary-button"
                : "border border-slate-700 text-slate-300 hover:bg-slate-900 hover:text-white"
                }`}
            >
              {likeExist ? "Liked" : "Like"}
            </button>

          </div>
        </div>

        
        <Right />

      </div>
      
    </>
  )
}


export default Post

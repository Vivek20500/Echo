import React, { useState, useEffect } from 'react'
import axios from "axios"
import { useParams, Link } from 'react-router-dom'
import { Right, Left } from './subcomponents/SideBox'
import Header from './subcomponents/Header'
import { useNavigate } from 'react-router-dom'
import Back from './subcomponents/Back'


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


  const [showRight, setShowRight] = useState(false)
  const [showLeft, setShowLeft] = useState(false)

  const handleLeftToggle = () => {
    setShowLeft(!showLeft);
  }
  const handleRightToggle = () => {
    setShowRight(!showRight);
  }



  return (
    <>
      <Header />

      <div className="fixed h-fit w-fit z-51 top-9/12 right-4 rounded-lg p-2 flex flex-col lg:hidden ">
        <button className="h-20 w-40 rounded-t-full bg-red-600 px-3 py-1.5  z-50 border-4 border-[#233b1d] pixel-title text-sm text-[#fff8db] cursor-pointer"
          onClick={() => setShowLeft(!showLeft)}
        >
          {showLeft ? <p>X</p> : <p>STATS</p>}
        </button>
        {/* <div className="h-1 w-full bg-[#233b1d]"></div> */}
        <div className="absolute top-17 left-17 z-99 h-10 w-10 bg-white border-8 rounded-full border-[#233b1d]"></div>

        <button className="h-20 w-40 rounded-b-full bg-white px-3 py-1.5 text-[10px] z-50 border-4 border-[#233b1d] pixel-title text-sm text-[#183618] cursor-pointer"
          onClick={() => setShowRight(!showRight)}
        >
          {showRight ? <p>X</p> : <p>POST</p>}
        </button>
      </div>


      <div className="page-enter relative z-10 min-h-screen flex flex-col gap-4 p-4 lg:grid lg:grid-cols-[180px_1fr_300px]">

        <div className="hidden lg:block" >
          <Left />
        </div>

        <div className="overflow-hidden game-panel">
          <Back />

          <div className="space-y-5 bg-[#fcfbe9] p-5">
            <div>
              <Link
                to={`/user/${thePost?.userid}`}
                className="pixel-text text-base font-semibold text-[#183618] underline-offset-4 transition hover:text-[#4f8ec7] hover:underline"
              >
                {thePost?.userName}
              </Link>

              <p className="mt-1 text-sm text-[#4b6f35]">
                {thePost?.email}
              </p>
            </div>

            <div>
              <h1 className="pixel-title text-xl text-[#183618]">
                {thePost?.title}
              </h1>
              <p className='mt-3 leading-7 text-[#183618]'>{thePost?.talk}</p>
            </div>

            <div className="flex flex-wrap gap-6 border-y-4 border-[#233b1d] py-4 text-sm text-[#4b6f35]">
              <span>{fakeLikes} Likes</span>
              <span>{thePost?.views} Views</span>
              <span>{formatTimeInIst(thePost?.time)}</span>
            </div>

            <button
              onClick={onLiked}
              className={`poke-button px-5 py-2 text-sm ${likeExist ? 'bg-[#5fb34b]' : ''}`}
            >
              {likeExist ? "Liked" : "Like"}
            </button>

          </div>
        </div>
        <div className="hidden lg:block">
          <Right />
        </div>
      </div>
      <div className={`${showLeft ? "fixed" : "hidden"} left-0 top-0 z-50 h-full w-full bg-[#000000]/50 lg:hidden`}>
        <Left />
      </div>
      <div className={`${showRight ? "fixed" : "hidden"} z-50 h-lvh w-full flex justify-center items-center bg-[#000000]/50 lg:hidden`}>
        <Right />
      </div>
    </>
  )
}


export default Post

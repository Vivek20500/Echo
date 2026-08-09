import React from 'react'
import { useState, useEffect } from 'react'
import axios from 'axios'
import { jwtDecode } from "jwt-decode";
import { Link } from 'react-router-dom';

export function Left() {
  const [stats, setStats] = useState({})
  const apiURL = import.meta.env.VITE_API_URL

  useEffect(() => {
    const fetchStats = async () => {
      const response = await axios.get(`${apiURL}/stats`)
      setStats(response.data.stats[0])
    }
    fetchStats()
  }, [])

  return (
    <>
      <div className="w-full rounded-lg p-2 game-panel lg:w-auto">
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-1 lg:gap-4">
          <div className="border-4 border-[#233b1d] bg-[#f8f7de] p-3">
            <p className="pixel-label text-xs uppercase tracking-wide text-[#4b6f35]">Users</p>
            <p className="pixel-title mt-2 text-md text-[#183618]">{stats.totalUsers}</p>
          </div>

          <div className="border-4 border-[#233b1d] bg-[#f8f7de] p-3">
            <p className="pixel-label text-xs uppercase tracking-wide text-[#4b6f35]">Posts</p>
            <p className="pixel-title mt-2 text-md text-[#183618]">{stats.totalPosts}</p>
          </div>

          <div className="border-4 border-[#233b1d] bg-[#f8f7de] p-3">
            <p className="pixel-label text-xs uppercase tracking-wide text-[#4b6f35]">Likes</p>
            <p className="pixel-title mt-2 text-md text-[#183618]">{stats.totalLikes}</p>
          </div>

          <div className="border-4 border-[#233b1d] bg-[#f8f7de] p-3">
            <p className="pixel-label text-xs uppercase tracking-wide text-[#4b6f35]">Views</p>
            <p className="pixel-title mt-2 text-md text-[#183618]">{stats.totalViews}</p>
          </div>
        </div>
      </div>
    </>
  )
}


export function Right() {
  const [title, setTitle] = useState('')
  const [talk, setTalk] = useState('')
  const [message, setMessage] = useState("")
  const [disable, setDisable] = useState(false)
  const [colour, setColour] = useState(false)

  const apiURL = import.meta.env.VITE_API_URL


  const handlePost = async () => {
    setDisable(true)
    const trimmedTitle = title.trim()
    const trimmedTalk = talk.trim()

    if (trimmedTitle === "" || trimmedTalk === "") {
      setMessage("Fill all the fields")
      setDisable(false)
    } else if (trimmedTitle.length >= 50) {
      setMessage("title cant be longer than 50 letters")
    } else {
      setMessage("Posting")
      try {
        const token = localStorage.getItem("token");
        const response = await axios.post(`${apiURL}/post`, {
          title: trimmedTitle,
          talk: trimmedTalk
        },
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        )
        setTitle("")
        setTalk("")
        setMessage(response.data.msg)
        if (response.data.statusCode == 200) {
          setColour(true)
        }
        setDisable(false)

      } catch (err) {
      }

    }
  }
  const token = localStorage.getItem("token");
  const decoded = jwtDecode(token)
  return (
    <>
      <div className="">
        <div className="sticky top-20">
          <div className="w-75 game-panel p-4">
            <h2 className="pixel-title mb-4 text-sm text-[#183618]">
              Create Post
            </h2>

            <input
              className="mb-3 w-full border-4 border-[#233b1d] bg-[#fffef5] px-3 py-2 text-sm text-[#183618] outline-none placeholder:text-[#78905c]"
              placeholder="Title"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value)
                if (e.target.value.length >= 50) {
                  setMessage("title cant be longer than 50 letters")
                } else {
                  setMessage("")
                }
              }}
            />

            <textarea
              rows={5}
              className="w-full resize-none border-4 border-[#233b1d] bg-[#fffef5] px-3 py-2 text-sm text-[#183618] outline-none placeholder:text-[#78905c]"
              placeholder="What's happening?"
              value={talk}
              onChange={(e) => setTalk(e.target.value)}
            />

            {message && (
              <p className={`mt-2 text-sm ${colour ? 'text-[#4b6f35]' : 'text-[#b22d3a]'}`}>
                {message}
              </p>
            )}

            <button
              className="poke-button mt-4 w-full cursor-pointer py-2"
              onClick={disable ? () => { } : () => handlePost()}
            >
              Post
            </button>
          </div>
        </div>
      </div>
    </>
  )
}

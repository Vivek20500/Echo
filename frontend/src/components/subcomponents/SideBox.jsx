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
      <div className="md:sticky top-20 w-full lg:w-auto rounded-lg p-4 glass-panel">

        <div className="grid grid-cols-4 gap-3 lg:grid-cols-1 lg:gap-4">

          <div>
            <p className="text-xs uppercase tracking-wide text-slate-500">
              Users
            </p>
            <p className="text-2xl font-semibold text-white">
              {stats.totalUsers}
            </p>
          </div>

          <div>
            <p className="text-xs uppercase tracking-wide text-slate-500">
              Posts
            </p>
            <p className="text-2xl font-semibold text-white">
              {stats.totalPosts}
            </p>
          </div>

          <div>
            <p className="text-xs uppercase tracking-wide text-slate-500">
              Likes
            </p>
            <p className="text-2xl font-semibold text-white">
              {stats.totalLikes}
            </p>
          </div>

          <div>
            <p className="text-xs uppercase tracking-wide text-slate-500">
              Views
            </p>
            <p className="text-2xl font-semibold text-white">
              {stats.totalViews}
            </p>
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
    <div className="hidden lg:block">
      <div className="sticky top-20">
        <div className="w-[300px] rounded-lg p-4 glass-panel">

          <h2 className="text-lg font-semibold text-white mb-4">
            Create Post
          </h2>

          <input
            className="w-full mb-3 rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white placeholder:text-slate-500 outline-none transition focus:border-slate-400"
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
            className="w-full resize-none rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white placeholder:text-slate-500 outline-none transition focus:border-slate-400"
            placeholder="What's happening?"
            value={talk}
            onChange={(e) => setTalk(e.target.value)}
          />

          {message && (
            <p className={`mt-2 text-sm ${colour ? 'text-slate-300' : 'text-red-300'} `}>
              {message}
            </p>
          )}

          <button
            className={`mt-4 w-full rounded-md py-2 font-medium transition-all
        duration-500
        ease-in-out bg-cyan-500 text-amber-50 cursor-pointer hover:bg-amber-50 hover:text-slate-950 `}
            onClick={disable ? () => { } : () => handlePost()}
          >
            Post
          </button>

        </div>
      </div>
    </div>
  )
}

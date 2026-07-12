import React from 'react'
import { useNavigate } from 'react-router-dom'

function Luckybutton() {
    const navigate=useNavigate()
  return (
    <>
        <div className="flex items-center justify-between border-b border-slate-800 px-5 py-3">
            <p className="text-sm font-medium text-slate-300">Post</p>
            <button
              onClick={() => navigate("/home")}
              className="rounded-md border border-slate-700 px-3 py-1.5 text-sm text-slate-200 transition hover:bg-slate-900"
            >
              Back to feed
            </button>
          </div>
    </>
  )
}

export default Luckybutton

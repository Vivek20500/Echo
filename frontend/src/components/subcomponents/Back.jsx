import React from 'react'
import { useNavigate } from 'react-router-dom'

function Back() {
    const navigate=useNavigate()
  return (
    <>
        <div className="flex items-center justify-between border-[#233b1d]  ">
            <button
              onClick={() => {
                navigate("/home")
              }}
              className="poke-button px-3 py-1.5 text-[10px] cursor-pointer "
            >
              Back to feed
            </button>
          </div>
    </>
  )
}

export default Back

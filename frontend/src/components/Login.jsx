import React from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

function Login() {
  const navigate=useNavigate()
  const [show,setShow]=useState(false)
  
  
  const [password,setPassword]=useState('')
  const [email,setEmail]=useState('')
  
  const [message,setMessage]=useState('')

  const handleRegister=()=>{
    navigate('/register')
  }

  const apiURL=import.meta.env.VITE_API_URL

  const handleLogin=async()=>{
    try{
      const lowerEmail=email.toLowerCase()
      const response=await axios.post(`${apiURL}/login`,{
        email:lowerEmail,password
      })
      localStorage.setItem("token",response.data.token)
      navigate('/home')

    }catch(err){
      setMessage(err.response.data.msg)
    }
  }

  return (
    <>
      <div className='page-enter relative flex min-h-screen w-full items-center justify-center px-4 py-8 text-slate-100'>
        <div className='auth-panel z-10 w-full max-w-sm overflow-hidden game-panel'>
          <div className='border-b-4 border-[#233b1d] bg-[#5fb34b] px-5 py-5'>
            <h1 className='pixel-title text-xl text-[#fff8db]'>Log in</h1>
            <p className='pixel-text mt-2 text-sm text-[#183618]'>Welcome back to Echo.</p>
          </div>

          <div className='flex border-b-4 border-[#233b1d] bg-secondary text-sm'>
            <p className='w-1/2 cursor-pointer border-r-4 border-[#233b1d] bg-[#f8f7de] px-5 py-3 text-center font-medium text-[#183618]'>Login Page</p>
            <p
              onClick={()=>handleRegister()}
              className='w-1/2 cursor-pointer px-5 py-3 text-center text-[#183618] transition hover:bg-[#fff8db]'
            >Register</p>
          </div>

          <div className='space-y-4 bg-[#fcfbe9] px-5 py-5'>
            <div>
              <p className='pixel-label mb-2 text-sm font-medium text-[#183618]'>Email</p>
              <input
                required={true}
                type='email'
                placeholder='Email'
                value={email}
                className='w-full border-4 border-[#233b1d] bg-[#fffef5] px-3 py-2.5 text-[#183618] outline-none placeholder:text-[#78905c] focus:border-[#4f8ec7]'
                onChange={e=>setEmail(e.target.value)}/>
            </div>

            <div>
              <p className='pixel-label mb-2 text-sm font-medium text-[#183618]'>Password</p>
              <div className='flex overflow-hidden border-4 border-[#233b1d] bg-[#fffef5]'>
                <input
                  required={true}
                  type={show?'text':'password'}
                  placeholder='Password'
                  value={password}
                  className='min-w-0 flex-1 bg-transparent px-3 py-2.5 text-[#183618] outline-none placeholder:text-[#78905c]'
                  onChange={e=>setPassword(e.target.value)}
                />
                <button
                  className='cursor-pointer border-l-4 border-[#233b1d] bg-[#7fc8ff] px-3 text-sm text-[#183618] transition hover:bg-[#4f8ec7]'
                  
                  onClick={() => {
                    setShow(!show)
                  }}
                >{show?'Hide':'Show'}</button>
              </div>
            </div>

            <div className='min-h-6 rounded-md text-sm font-medium text-[#b22d3a]'>
              {message}
            </div>

            <button
              onClick={()=>handleLogin()}
              className='poke-button w-full cursor-pointer px-4 py-3'
            >Submit</button>
          </div>
        </div>
      </div>
    </>
  )
}

export default Login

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
      const response=await axios.post(`${apiURL}/login`,{
        email,password
      })
      localStorage.setItem("token",response.data.token)
      navigate('/home')

    }catch(err){
      setMessage(err.response.data.msg)
    }
  }

  return (
    <>
      <div className='page-enter min-h-screen w-full flex items-center justify-center px-4 py-8 text-slate-100'>
        <div className='auth-panel w-full max-w-sm overflow-hidden rounded-lg glass-panel'>
          <div className='border-b border-slate-800 px-5 py-5'>
            <h1 className='text-2xl font-semibold text-white'>Log in</h1>
            <p className='mt-1 text-sm text-slate-400'>Welcome back to Echo.</p>
          </div>

          <div className='flex border-b border-slate-800 text-sm'>
            <p
              className='w-1/2 cursor-pointer border-b-2 border-slate-200 px-5 py-3 text-center font-medium text-white'
            >Login Page</p>
            <p 
              onClick={()=>handleRegister()}
              className='w-1/2 cursor-pointer px-5 py-3 text-center text-slate-400 transition hover:bg-slate-900 hover:text-white'
            >Register</p>
          </div>
          
          <div className='space-y-4 px-5 py-5'>
            <div>
              <p className='mb-2 text-sm font-medium text-slate-200'>Email</p>
              <input 
                required={true}
                type='email' 
                placeholder='Email'
                value={email}
                className='w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2.5 text-slate-100 outline-none transition placeholder:text-slate-500 focus:border-slate-400'
                onChange={e=>setEmail(e.target.value)}/>
            </div>

            <div>
              <p className='mb-2 text-sm font-medium text-slate-200'>Password</p>
              <div className='flex overflow-hidden rounded-md border border-slate-700 bg-slate-950 transition focus-within:border-slate-400'>
                <input
                  required={true}
                  type={show?'text':'password'} 
                  placeholder='Password'
                  value={password}
                  className='min-w-0 flex-1 bg-transparent px-3 py-2.5 text-slate-100 outline-none placeholder:text-slate-500'
                  onChange={e=>setPassword(e.target.value)}
                />
                <button
                  className='cursor-pointer border-l border-slate-700 px-3 text-sm text-slate-300 transition hover:bg-slate-900 hover:text-white' 
                  onClick={()=>setShow(!show)}
                >{show?'Hide':'Show'}</button>
              </div>
            </div>

            <div className='min-h-6 rounded-md text-sm font-medium text-red-300'>
              {message}
            </div>

            <button
              onClick={()=>handleLogin()}
              className='primary-button w-full cursor-pointer px-4 py-3'
            >Submit</button>
          </div>
        </div>
        
      </div>
    </>
  )
}

export default Login

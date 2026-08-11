import React from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'


function Register() {
  const navigate=useNavigate()
  const [show,setShow]=useState(false)
  
  
  const [name,setName]=useState('')
  const [password,setPassword]=useState('')
  const [email,setEmail]=useState('')
  
  const [message,setMessage]=useState('')

  const handleLogin=()=>{
    navigate('/login')
  }
  const apiURL=import.meta.env.VITE_API_URL

  const handleRegister=async ()=>{
    setName(name.trim());
    setEmail(email.trim())
    setPassword(password.trim());
    
    if(name==="" || email==="" || password===""){
      setMessage("Fill all the Fields")
    }else{
      try{
          const lowerEmail=email.toLowerCase()
          const response=await axios.post(`${apiURL}/register`,{
            name,email:lowerEmail,password
          })
          alert(response.data.msg)
          navigate('/tutorial')
        }catch(err){
          if (err.response){
            setMessage(err.response.data.msg)
          }else{
            alert("Server Unreachable")
          }
      }
    }

  }

  return (
    <>
      <div className='page-enter relative flex min-h-screen w-full items-center justify-center px-4 py-8 text-slate-100'>
        <div className='auth-panel z-10 w-full max-w-sm overflow-hidden game-panel'>
          <div className='border-b-4 border-[#233b1d] bg-[#5fb34b] px-5 py-5'>
            <h1 className='pixel-title text-xl text-[#fff8db]'>Create account</h1>
            <p className='pixel-text mt-2 text-sm text-[#183618]'>Set up your Echo profile.</p>
          </div>

          <div className='flex border-b-4 border-[#233b1d] bg-secondary text-sm'>
            <p
              onMouseEnter={() => {
              }}
              onClick={()=>handleLogin()}
              className='w-1/2 cursor-pointer px-5 py-3 text-center text-[#183618] transition hover:bg-[#fff8db]'
            >Login Page</p>
            <p className='w-1/2 cursor-pointer border-l-4 border-[#233b1d] bg-[#f8f7de] px-5 py-3 text-center font-medium text-[#183618]'>Register</p>
          </div>

          <div className='space-y-4 bg-[#fcfbe9] px-5 py-5'>
            <div>
              <p className='pixel-label mb-2 text-sm font-medium text-[#183618]'>Name</p>
              <input
                required={true}
                type='text'
                placeholder='Name'
                value={name}
                className='w-full border-4 border-[#233b1d] bg-[#fffef5] px-3 py-2.5 text-[#183618] outline-none placeholder:text-[#78905c] focus:border-[#4f8ec7]'
                onChange={e=>setName(e.target.value)}/>
            </div>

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

            <div className='min-h-6 text-sm font-medium text-[#b22d3a]'>
              {message}
            </div>

            <button
              className='poke-button w-full cursor-pointer px-4 py-3'
              onClick={()=>handleRegister()}
            >Submit</button>
          </div>
        </div>
      </div>
    </>
  )
}

export default Register

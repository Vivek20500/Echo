import React from 'react'
import { Navigate, Outlet } from 'react-router-dom'
import Login from '../Login'
import { useEffect } from 'react'
import axios from 'axios'
import { useState } from 'react'

function ProtectedRoute() {
  const [isAuthorised,setIsAuthorised]=useState(null)
  const server_URI=import.meta.env.VITE_API_URL
  
  useEffect(()=>{
    const verifyToken=async()=>{
      const token=localStorage.getItem("token")
      
      if(!token){
        setIsAuthorised(false)
        return
      }
      
      try{
        const response=await axios.get(`${server_URI}/auth`,{
          headers: {
              authorization: `Bearer ${token}`
          }
        })
        setIsAuthorised(response.data.success)
      }catch(err){
        setIsAuthorised(false)
      }
    }
    
    verifyToken();
  }

  ,[])

  if (isAuthorised === null) {
    return <div>Loading...</div>;
  }
  return isAuthorised?<Outlet/>:<Navigate to="/login"/>

}

export default ProtectedRoute
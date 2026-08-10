import './App.css'
import Login from './components/Login.jsx'
import Register from './components/Register.jsx'
import Test from './components/Test.jsx'
import Post from './components/Post.jsx'
import Error from './components/Error.jsx'
import Home from './components/Home.jsx'
import Myprofile from './components/Myprofile.jsx'
import Userprofile from './components/Userprofile.jsx'
import Shop from './components/Shop.jsx'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import ProtectedRoute from './components/utils/ProtectedRoute.jsx'
import { useEffect, useState } from 'react'

function App() {
  return (
    <div className="app-shell">
      <div className="scene-grass" />
      <div className="scene-pokemon scene-butterfree" />

      <div className="scene-pokemon scene-pikachu" />
      <div className="scene-pokemon scene-snorlax" />

      <div className="scene-pokemon scene-squirtle" />
      <div className="scene-pokemon scene-bulbasaur" />
      <div className="scene-pokemon scene-charmander" />

      



      {/* <div className="scene-dragonair" />
      <div className="scene-kadabra" />
      <div className="scene-butterfree" /> */}

      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route element={<ProtectedRoute />}>
            <Route path="/" element={<Home />} />
            <Route path="/home" element={<Home />} />
            <Route path="/test" element={<Test />} />
            <Route path="/post/:id" element={<Post />} />
            <Route path="/user/:id" element={<Userprofile />} />
            <Route path="/me" element={<Myprofile />} />
            <Route path="/shop" element={<Shop />} />
          </Route>

          <Route path='*' element={<Error />} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App

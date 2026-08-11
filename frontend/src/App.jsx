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
import Tutorial from './components/Tutorial.jsx'
import Tut from './components/subcomponents/Tut.jsx'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import ProtectedRoute from './components/utils/ProtectedRoute.jsx'
import { useEffect, useState } from 'react'

function App() {
  const [visible, setVisible] = useState(false);
  return (
    <div className="app-shell">
      <div className="scene-grass" />
      <div className="scene-pokemon scene-butterfree" />

      <div className="scene-pokemon scene-pikachu" />
      <div className="scene-pokemon scene-snorlax" />

      <div className="scene-pokemon scene-squirtle" />
      <div className="scene-pokemon scene-bulbasaur" />
      <div className="scene-pokemon scene-charmander" />

      <div className="fixed h-20 w-20 z-50 rounded-full top-10/12 left-4 hover:bg-[#ddff00] bg-[#ddff0082] border-4 border-[#233b1d] cursor-pointer text-5xl flex items-center justify-center transition hover:scale-110"
        onClick={() => setVisible(!visible)}>
        {visible ? <span className="text-[#233b1d]">X</span> : <span className="text-[#233b1d]">?</span>}

      </div>

      <div
        className={`fixed inset-0 z-40 flex items-center justify-center bg-[#00000075] transition-opacity duration-500 ${visible ? "block op" : "hidden"
          }`}
      >
        <Tut />
      </div>




      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/tutorial" element={<Tutorial />} />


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

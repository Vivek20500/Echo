import './App.css'
import Login from './components/Login.jsx'
import Register from './components/Register.jsx'
import Test from './components/Test.jsx'
import Post from './components/Post.jsx'
import Error from './components/Error.jsx'
import Home from './components/Home.jsx'
import Myprofile from './components/Myprofile.jsx'
import Userprofile from './components/Userprofile.jsx'
import {BrowserRouter,Routes, Route} from 'react-router-dom'
import ProtectedRoute from './components/utils/ProtectedRoute.jsx'

function App() {
  return (
    <div className="app-shell" >
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route element={<ProtectedRoute/>}>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/test" element={<Test/>} />
          <Route path="/post/:id" element={<Post />} />
          <Route path="/user/:id" element={<Userprofile />} />
          <Route path="/me" element={<Myprofile />} />
        </Route>

        <Route path='*' element={<Error/>}/>
      </Routes>
    </BrowserRouter>
    
    </div>
  )
}

export default App

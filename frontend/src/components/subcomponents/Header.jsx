import React from 'react'
import SearchBar from '../SearchBar'
import { Link } from 'react-router-dom'


function Header() {
  return (
    <header className='sticky top-0 z-30 w-full border-b border-slate-800 bg-slate-950/95 px-4 py-3'>
      <div className='mx-auto flex w-full max-w-6xl flex-col gap-3 sm:flex-row sm:items-center'>

        <Link
          to='/home'
          className='w-fit text-2xl font-semibold tracking-normal text-slate-50 transition hover:shadow-md hover:drop-shadow-lime-50 hover:drop-shadow-md sm:text-3xl'
        >
          Echo
        </Link>

        <div className="w-full sm:flex-1 sm:px-6">
          <SearchBar />
        </div>

        <Link
          to={`/me`}
          className='w-fit rounded-md px-3 py-2 text-sm font-medium text-slate-300 transition hover:bg-slate-900 hover:text-white border-2 border-white/35 hover:border-white/50 hover:shadow-md hover:shadow-white/20'
        >
          Your Profile
        </Link>
      </div>
    </header>
  )
}

export default Header

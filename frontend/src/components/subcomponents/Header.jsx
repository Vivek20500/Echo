import React from 'react'
import SearchBar from '../SearchBar'
import { Link } from 'react-router-dom'


function Header() {
  return (
    <header className='sticky top-0 z-30 w-full border-b-4 border-[#233b1d] bg-[#f8f7de]/95 px-4 py-3 backdrop-blur-sm'>
      <div className='mx-auto flex w-full max-w-6xl flex-col gap-3 sm:flex-row sm:items-center'>

        <Link
          to='/home'
          className='pixel-title w-fit text-lg text-[#183618] transition hover:-translate-y-px sm:text-2xl'
        >
          Echo
        </Link>

        <div className="w-full sm:flex-1 sm:px-6">
          <SearchBar />
        </div>

        <Link
          to={`/me`}
          className='poke-button w-fit px-3 py-2 text-[10px] font-medium text-[#fff8db]'
        >
          Your Profile
        </Link>
      </div>
    </header>
  )
}

export default Header

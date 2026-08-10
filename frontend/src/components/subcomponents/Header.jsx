import { React } from 'react'
import { useEffect,useState } from 'react'
import SearchBar from '../SearchBar'

import { Link } from 'react-router-dom'
import axios from 'axios'





function Header() {
  const apiURL = import.meta.env.VITE_API_URL
  const [pokeCoins, setPokeCoins] = useState(0);

  useEffect(() =>async () => {
    const response = await axios.get(`${apiURL}/coins`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`
      }
    });
    setPokeCoins(response.data.pokeCoins);
  }, [pokeCoins]);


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

        <div className='flex w-full items-center justify-between gap-3 sm:w-fit sm:justify-end'>
          <Link
            to={`/me`}
            className='poke-button w-fit px-3 py-2 text-[10px] font-medium text-[#fff8db]'
          >
            Your Profile
          </Link>
          <Link
            to={`/shop`}
            className='poke-button w-fit px-3 py-2 text-[10px] font-medium text-[#fff8db]'
          >
            Shop
          </Link>
          <div className="my-3">
            Coins: <span className='font-semibold text-[#183618]'>{pokeCoins}</span>

          </div>
        </div>
      </div>
    </header>
  )
}

export default Header

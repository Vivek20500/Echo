import React, { useEffect, useState } from 'react'
import { Right, Left } from './subcomponents/SideBox'
import Header from './subcomponents/Header'
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Luckybutton from './subcomponents/Luckybutton';

function Home() {
    const [talks, setTalks] = useState([])
    const navigate = useNavigate()
    const [clicked, setClicked] = useState(true)

    const apiURL = import.meta.env.VITE_API_URL

    const formatTimeInIst = (time) => {
        if (!time) {
            return "-"
        }

        return new Intl.DateTimeFormat('en-GB', {
            dateStyle: 'short',
            timeStyle: 'short',
            hour12: true,
            timeZone: 'Asia/Kolkata'
        }).format(new Date(time))
    }

    const handleLucky = async () => {
        const response = await axios.get(`${apiURL}/lucky`)
        setTalks([...response.data.talks].sort((a, b) => new Date(b.time) - new Date(a.time)))
    }

    useEffect(() => {
        handleLucky()

    }, [])

    return (
        <>
            <Header />
            <div className="page-enter min-h-screen grid grid-cols-1 lg:grid-cols-[150px_1fr_300px] gap-4 p-4">
                <div className="lg:block">
                    <Left />
                </div>
                <div className="overflow-hidden rounded-lg ">

                    <div className="flex items-center justify-center border-b border-slate-800 px-5 py-3" >

                        <button
                            className="
                            group relative overflow-hidden
                            rounded-lg bg-blue-600
                            px-6 py-3
                            text-white font-semibold
                            " 
                            onClick={() => handleLucky()}
                        >
                            <span
                                className="
            absolute inset-0
            -translate-x-full
            bg-gradient-to-r
            from-transparent
            via-white/40
            to-transparent
            transition-transform
            duration-700
            ease-out
            group-hover:translate-x-full
        "
                            />

                            <span className="relative z-10">
                                Make Me Feel Lucky
                            </span>
                        </button>
                    </div>

                    <div>
                        {talks.map((talk) => (
                            <Link
                                key={talk._id}
                                to={`/post/${talk._id}`}
                                className="interactive-card block border-b border-slate-800 px-5 py-4 last:border-b-0"
                            >
                                <div className="flex items-center justify-between">
                                    <p className="font-medium text-slate-300">
                                        {talk.userName}
                                    </p>

                                    <p className="text-xs text-slate-500">
                                        {formatTimeInIst(talk.time)}
                                    </p>
                                </div>

                                <h3 className="mt-2 text-lg font-semibold text-white">
                                    {talk.title}
                                </h3>


                                <div className="mt-4 flex gap-6 text-sm text-slate-400">
                                    <span>{talk.likes} Likes</span>
                                    <span>{talk.views} Views</span>
                                </div>
                            </Link>
                        ))}
                    </div>

                </div>
                
                <Right />
            </div>
        </>
    )
}

export default Home

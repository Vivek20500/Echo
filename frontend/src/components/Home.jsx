import React, { useEffect, useState, useRef } from 'react'
import { Right, Left } from './subcomponents/SideBox'
import Header from './subcomponents/Header'
import { Link } from 'react-router-dom';
import axios from 'axios';
import InfiniteScroll from 'react-infinite-scroll-component';

function Home() {
    const [talks, setTalks] = useState([])
    const pageRef = useRef(1);
    const [hasMore, setHasMore] = useState(true);
    const isFetchingRef = useRef(false);
    const pageSize = 4;


    const apiURL = import.meta.env.VITE_API_URL

    const mergeUniqueTalks = (currentTalks, incomingTalks) => {
        const seenIds = new Set(currentTalks.map(talk => talk._id));

        return [
            ...currentTalks,
            ...incomingTalks.filter(talk => talk && !seenIds.has(talk._id))
        ];
    }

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

    const fetchPosts = async () => {
        if (isFetchingRef.current) {
            return;
        }

        isFetchingRef.current = true;
        console.log("Fetching page:", pageRef.current);
        try {
            const res = await axios.get(
                `${apiURL}/scroll?page=${pageRef.current}`
            );

            const nextTalks = res.data.talks ?? res.data ?? [];

            if (!Array.isArray(nextTalks) || nextTalks.length === 0) {
                setHasMore(false);
                return;
            }

            setTalks(prev => mergeUniqueTalks(prev, nextTalks));
            setHasMore(Boolean(res.data.hasMore ?? nextTalks.length === pageSize));
            pageRef.current += 1;

        } catch (err) {
            console.log(err);
        } finally {
            isFetchingRef.current = false;
        }
    };


    useEffect(() => {
        fetchPosts();

    }, [])

    const [showRight, setShowRight] = useState(false)
    const [showLeft, setShowLeft] = useState(false)

    const handleLeftToggle = () => {
        setShowLeft(!showLeft);
    }
    const handleRightToggle = () => {
        setShowRight(!showRight);
    }


    return (
        <>
            <Header />
            <div className="fixed h-fit w-fit z-50 top-9/12 right-4 rounded-lg p-2 flex flex-col lg:hidden "> 
                <button className="h-20 w-40 rounded-t-full bg-red-600 px-3 py-1.5  z-50 border-4 border-[#233b1d] pixel-title text-sm text-[#fff8db] cursor-pointer"
                    onClick={() => setShowLeft(!showLeft)}
                >
                    {showLeft ? <p>X</p> : <p>STATS</p>} 
                </button>
                {/* <div className="h-1 w-full bg-[#233b1d]"></div> */}
                <div className="absolute top-17 left-17 z-99 h-10 w-10 bg-white border-8 rounded-full border-[#233b1d]"></div>

                <button className="h-20 w-40 rounded-b-full bg-white px-3 py-1.5 text-[10px] z-50 border-4 border-[#233b1d] pixel-title text-sm text-[#183618] cursor-pointer"
                    onClick={() => setShowRight(!showRight)}
                >
                    {showRight ? <p>X</p> : <p>POST</p>}
                </button>
            </div>
            <div className="page-enter relative z-10 min-h-screen grid grid-cols-1 gap-4 p-4 lg:grid-cols-[180px_1fr_300px]">

                <div className="hidden lg:block">
                    <Left />
                </div>
                <div className="overflow-hidden game-panel">
                    <div className="border-b-4 border-[#233b1d] bg-[#5fb34b] px-4 py-3">
                        <p className="pixel-title text-sm text-[#fff8db]">Poke Feed</p>
                    </div>

                    <InfiniteScroll
                        dataLength={talks.length}
                        next={fetchPosts}
                        hasMore={hasMore}
                        loader={<div className="px-5 py-4 text-sm text-[#183618]">Loading...</div>}
                        endMessage={
                            <p className="px-5 py-4 text-center text-sm text-[#183618]">
                                No more posts
                            </p>
                        }
                    >
                        {talks.map(talk => (
                            <Link
                                key={talk._id}
                                to={`/post/${talk._id}`}
                                className="block"
                            >
                                <div className="interactive-card border-b-4 border-[#233b1d] bg-[#fcfbe9]/90 px-5 py-4 last:border-b-0">
                                    <div className="flex items-center justify-between gap-2">
                                        <p className="pixel-text text-sm font-semibold text-[#183618]">
                                            {talk.userName}
                                        </p>

                                        <p className="pixel-label text-xs text-[#4b6f35]">
                                            {formatTimeInIst(talk.time)}
                                        </p>
                                    </div>

                                    <h3 className="mt-2 text-lg font-semibold text-[#183618]">
                                        {talk.title}
                                    </h3>

                                    <div className="mt-4 flex flex-wrap gap-6 text-sm text-[#4b6f35]">
                                        <span>{talk.likes} Likes</span>
                                        <span>{talk.views} Views</span>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </InfiniteScroll>

                </div>
                <div className="hidden lg:block">
                    <Right />
                </div>


                
                <div className={`${showLeft ? "fixed" : "hidden"} left-0 top-0 z-50 h-full w-full bg-[#000000]/50 lg:hidden`}>
                    <Left />
                </div>
                <div className={`${showRight ? "fixed" : "hidden"} 
                z-50 h-lvh w-full flex justify-center items-center bg-[#000000]/50 lg:hidden`}>
                    <Right />
                </div>
            </div>
        </>
    )
}

export default Home

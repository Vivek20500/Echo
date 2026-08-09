import { React, useState } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import { Right, Left } from './subcomponents/SideBox'
import Header from './subcomponents/Header'
import { useEffect } from 'react'
import axios from 'axios'
import Xpmeter from './XpMeter'



function Userprofile() {
    const navigate = useNavigate()
    const id = useParams().id
    const apiURL = import.meta.env.VITE_API_URL


    const [userData, setUserData] = useState(null)
    const [posts, setPosts] = useState([])

    const formatDate = (value) => {
        if (!value) {
            return "-"
        }

        return new Intl.DateTimeFormat('en-GB', {
            dateStyle: 'short',
            timeStyle: 'short',
            hour12: true,
            timeZone: 'Asia/Kolkata'
        }).format(new Date(value))
    }

    useEffect(() => {
        const fetchUserProfile = async () => {
            try {
                const response = await axios.get(`${apiURL}/user/${id}`, {
                });
                const data = await response.data;
                setUserData(data.user);
                setPosts([...data.posts].sort((a, b) => new Date(b.time) - new Date(a.time)));
            } catch (error) {
                console.error('Error fetching user profile:', error);
            }
        };
        fetchUserProfile();

    }, [id]);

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
            <div className="page-enter relative z-10 min-h-screen grid grid-cols-1 gap-4 p-4 lg:grid-cols-[250px_1fr_300px]">
                <div className="hidden lg:block">
                    <Left />
                </div>
                <div className='overflow-hidden game-panel'>
                    <div className='flex items-center justify-between border-b-4 border-[#233b1d] bg-[#5fb34b] px-5 py-3'>
                        <p className="pixel-title text-sm text-[#fff8db]">Profile</p>
                        <button
                            className='poke-button px-3 py-1.5 text-[10px]'
                            onClick={() => navigate(`/home`)}
                        >
                            Back to feed
                        </button>
                    </div>
                    <div className="space-y-4 bg-[#fcfbe9] p-5">
                        <section className="game-panel p-5">
                            {userData ? (
                                <div className="space-y-2 grid grid-cols-1 gap-4 md:grid md:grid-cols-2">
                                    <div>
                                        <div>
                                            <p className="pixel-title text-xl text-[#183618]">{userData.name}</p>
                                            <p className="pixel-text mt-2 text-sm text-[#4b6f35]">{userData.email}</p>
                                            <p className="pixel-label mt-2 text-sm text-[#4b6f35]">Joined: {formatDate(userData.createdDate)}</p>
                                        </div>
                                        <div>
                                            {userData.experience && (
                                                <p className="pixel-label text-sm text-[#4b6f35]">Level: {Math.floor(Math.pow(userData.experience, 1 / 1.83575)) + 1}</p>
                                            )}
                                        </div>
                                    </div>
                                    <div>
                                        {userData.experience && userData.level && (
                                            <Xpmeter user={userData} />
                                        )}
                                    </div>
                                </div>
                            ) : (
                                <p className="pixel-text text-sm text-[#4b6f35]">User data not available</p>
                            )}
                        </section>
                        <div>
                            {posts.length > 0 ? (
                                <div className="space-y-2">
                                    {posts.map((post) => (
                                        <Link
                                            key={post._id}
                                            to={`/post/${post._id}`}
                                            className='interactive-card block border-4 border-[#233b1d] bg-[#f8f7de] p-3 text-inherit'
                                        >
                                            <div key={post._id} className="space-y-1">
                                                <p className="font-medium text-[#183618]">{post.title}</p>
                                                <div className="flex flex-wrap gap-3 text-sm text-[#4b6f35]">
                                                    <p>Views: {post.views}</p>
                                                    <p>Time: {formatDate(post.time)}</p>
                                                </div>
                                            </div>
                                        </Link>
                                    ))}
                                </div>
                            ) : (
                                <p className="pixel-text text-sm text-[#4b6f35]">No posts available</p>
                            )}
                        </div>
                    </div>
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

export default Userprofile

import { React, useState } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import { Right,Left } from './subcomponents/SideBox'
import Header from './subcomponents/Header'
import { useEffect } from 'react'
import axios from 'axios'




function ProfileMe() {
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

    return (
        <>
            <Header />
            <div className="page-enter min-h-screen grid grid-cols-1 md:grid-cols-[250px_1fr_300px] gap-4 p-4">
                <div className="md:block">
                    <Left/>

                </div>
                <div className='overflow-hidden rounded-lg glass-panel'>

                    <div className='flex items-center justify-between border-b border-slate-800 px-5 py-3'>
                        <p className="text-sm font-medium text-slate-300">Profile</p>
                        <button
                            className='rounded-md border border-slate-700 px-3 py-1.5 text-sm text-slate-200 transition hover:bg-slate-900'
                            onClick={() => navigate(`/home`)}
                        >
                            Back to feed
                        </button>
                    </div>
                    <div className="space-y-4 p-5">
                        <div className="rounded-lg border border-slate-800 bg-slate-950/40 p-5">
                            {userData ? (
                                <div className="space-y-2">
                                    <p className="text-2xl font-semibold text-white">{userData.name}</p>
                                    <p className="text-sm text-slate-300">{userData.email}</p>
                                    <p className="text-sm text-slate-400">Joined: {formatDate(userData.createdDate)}</p>
                                </div>
                            ) : (
                                <p className="text-sm text-slate-400">User data not available</p>
                            )}
                        </div>
                        <div>
                            {posts.length > 0 ? (
                                <div className="space-y-2">
                                    {posts.map((post) => (
                                        <Link
                                            key={post._id}
                                            to={`/post/${post._id}`}
                                            className='interactive-card block rounded-lg border border-slate-800 p-3 text-inherit'
                                        >
                                            <div key={post._id} className="space-y-1">
                                                <p className="font-medium text-white">{post.title}</p>
                                                <div className="flex flex-wrap gap-3 text-sm text-slate-400">
                                                    <p>Views: {post.views}</p>
                                                    <p>Time: {formatDate(post.time)}</p>
                                                </div>
                                            </div>
                                        </Link>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-sm text-slate-400">No posts available</p>
                            )}
                        </div>
                    </div>
                </div>

                <Right />


            </div>
        </>
    )
}

export default ProfileMe

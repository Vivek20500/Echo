import { useState,useEffect } from 'react'
import { Link,useNavigate } from 'react-router-dom'
import Header from './subcomponents/Header'
import axios from 'axios'

function Myprofile() {
    const navigate = useNavigate();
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
                const response = await axios.get(`${apiURL}/me`, {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`
                    }
                });
                const data = await response.data;
                setUserData(data.user);
                setPosts([...data.posts].sort((a, b) => new Date(b.time) - new Date(a.time)));
            } catch (error) {
                console.error('Error fetching user profile:', error);
            }
        };
        fetchUserProfile();

    }, []);

    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/login");
    }

    return (
        <>
            <Header />
            <main className="page-enter mx-auto w-full max-w-4xl space-y-4 p-3 sm:p-6">
                <div>
                    <section className="rounded-lg p-5 glass-panel">
                        {userData ? (
                            <div className="space-y-2">
                                <p className="text-2xl font-semibold text-white">{userData.name}</p>
                                <p className="text-sm text-slate-300">{userData.email}</p>
                                <p className="text-sm text-slate-400">Joined: {formatDate(userData.createdDate)}</p>
                            </div>
                        ) : (
                            <p className="text-sm text-slate-400">User data not available</p>
                        )}
                    </section>
                    <div className="mt-3">
                        <button onClick={handleLogout} className="rounded-md border border-slate-700 px-4 py-2 text-sm font-medium text-slate-200 transition hover:bg-slate-900">
                            Log out
                        </button>
                    </div>
                </div>
                <section className="rounded-lg p-4 glass-panel">
                    <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-400">Your Posts</h2>
                    {posts.length > 0 ? (
                        <div className="space-y-2">
                            {posts.map((post) => (
                                <Link
                                    key={post._id}
                                    to={`/post/${post._id}`}
                                    className='interactive-card block rounded-lg border border-slate-800 p-3 text-inherit'
                                >
                                    <p className="text-base font-medium text-white">{post.title}</p>
                                    <div className="mt-1 flex flex-wrap gap-3 text-sm text-slate-400">
                                        <p>Views: {post.views}</p>
                                        <p>Time: {formatDate(post.time)}</p>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    ) : (
                        <p className="text-sm text-slate-400">No posts available</p>
                    )}
                </section>
            </main>
        </>
    )
}

export default Myprofile

import { useState,useEffect } from 'react'
import { Link,useNavigate } from 'react-router-dom'
import Header from './subcomponents/Header'
import axios from 'axios'
import pokedata from "../assets/pokemon2_151.json"
import Back from './subcomponents/Back'
import Xpmeter from './XpMeter'

function Myprofile() {
    const navigate = useNavigate();
    const apiURL = import.meta.env.VITE_API_URL


    const [userData, setUserData] = useState(null)
    const [posts, setPosts] = useState([])
    const [ownedPokemon, setOwnedPokemon] = useState([])
    const [activeTab, setActiveTab] = useState('posts')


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
                setOwnedPokemon(data.user.pokemon);

                const result = []
                pokedata.map(item => {
                    data.user.pokemon.map(poke => {
                        if (poke == item.id) {
                            result.push(item)
                        }
                    })
                });
                // console.log("Owned Pokemon:", result);
                setOwnedPokemon(result);
                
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
    const [hoveredPokemon, setHoveredPokemon] = useState(null);
    const [currLevel,setCurrLevel] = useState(0)
    

    return (
        <>
            <Header />
            <main className="page-enter relative z-10 mx-auto w-full max-w-4xl space-y-4 p-3 sm:p-6">
                <div>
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
                                            <p className="pixel-label text-sm text-[#4b6f35]">Level: {Math.floor(Math.pow(userData.experience, 1/1.83575))+1}</p>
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
                    <div className="mt-3 flex items-center justify-between gap-2">
                        <Back/>
                        <button onClick={handleLogout} className="poke-button px-4 py-2 text-[10px]">
                            Log out
                        </button>
                    </div>
                </div>

                <section className="game-panel p-4">
                    <div className='grid grid-cols-2 border-4 border-[#233b1d] bg-secondary p-2'>
                        <button
                            type="button"
                            onClick={() => setActiveTab('posts')}
                            className={`px-4 py-2 text-center text-sm font-medium transition ${activeTab === 'posts' ? 'bg-[#5fb34b] text-[#fff8db]' : 'text-[#183618] hover:bg-[#fff8db]'}`}
                        >
                            Posts
                        </button>
                        <button
                            type="button"
                            onClick={() => setActiveTab('pokemon')}
                            className={`px-4 py-2 text-center text-sm font-medium transition ${activeTab === 'pokemon' ? 'bg-[#5fb34b] text-[#fff8db]' : 'text-[#183618] hover:bg-[#fff8db]'}`}
                        >
                            Pokemon
                        </button>
                    </div>
                    {activeTab === 'posts' ? (
                        posts.length > 0 ? (
                            <div className="space-y-2 pt-4">
                                {posts.map((post) => (
                                    <Link
                                        key={post._id}
                                        to={`/post/${post._id}`}
                                        className='interactive-card block border-4 border-[#233b1d] bg-[#fcfbe9] p-3 text-inherit'
                                    >
                                        <p className="text-base font-medium text-[#183618]">{post.title}</p>
                                        <div className="mt-1 flex flex-wrap gap-3 text-sm text-[#4b6f35]">
                                            <p>Views: {post.views}</p>
                                            <p>Time: {formatDate(post.time)}</p>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        ) : (
                            <p className="pt-4 text-sm text-[#4b6f35]">No posts available</p>
                        )
                    ) : (
                        <div className="grid gap-2 pt-4 sm:grid-cols-4">
                            {ownedPokemon.map((pokemon) => (
                                <div
                                    key={pokemon.id}
                                    onMouseEnter={() => setHoveredPokemon(pokemon.id)}
                                    onMouseLeave={() => setHoveredPokemon(null)}
                                    className="flex flex-col items-center justify-center gap-1 border-4 border-[#233b1d] bg-[#fcfbe9] px-4 py-3 text-sm font-medium text-[#183618] transition hover:bg-[#fff8db]"
                                >
                                    <img src={hoveredPokemon === pokemon.id ? pokemon.gif : pokemon.image} alt={pokemon.name} className="mb-2 h-25 w-20 transition duration-1000" />
                                    <div>{pokemon.types.join(', ')}</div>
                                    <div>{pokemon.name}</div>
                                </div>
                            ))}
                        </div>
                    )}
                </section>
            </main>
        </>
    )
}

export default Myprofile

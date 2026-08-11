import { React, useEffect, useMemo, useState } from 'react'
import Header from './subcomponents/Header'
import axios from 'axios';
import pokedata from "../assets/pokemon2_151.json"
import { Link } from 'react-router-dom'


function Shop() {
    const apiURL = import.meta.env.VITE_API_URL
    const [shopData, setShopData] = useState([])
    const [userCoins, setUserCoins] = useState(0)
    const [pokeCoins, setPokeCoins] = useState(0);
    

    const ownedPokemon = useMemo(() => {
        const unownedIds = new Set(shopData.map((item) => Number(item)))
        return pokedata.filter((pokemon) => unownedIds.has(Number(pokemon.id)))
    }, [shopData])

    const fetchShopData = async () => {
        try {
            const response = await axios.get(`${apiURL}/shop`, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`
                }
            });
            setShopData(response.data.shop);
            setUserCoins(response.data.coins)
        } catch (err) {
            console.error('Error fetching shop data:', err);
        }
    }

    useEffect(() => {
        fetchShopData();
    }, [])

    const totalPokemon = pokedata.length
    const ownedCount = ownedPokemon.length
    const unownedCount = totalPokemon - ownedCount


    const [showMessage, setShowMessage] = useState(false);
    const unSufficientCoins = () => {
        setShowMessage(true);

        setTimeout(() => {
            setShowMessage(false);
        }, 2500);
    }

    const handlePurchase = async (pokemonId, cost) => {
        if (userCoins < cost) {
            unSufficientCoins();
            return;
        }
        const token = localStorage.getItem("token");
        try {
            const response = await axios.post(`${apiURL}/shop/purchase`, { pokemonId, cost }, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            console.log('Purchase response:', response.data.msg);
            fetchShopData();
            window.location.reload();
        } catch (error) {
            console.error('Error purchasing Pokémon:', error);
        }
    }

    

    return (
        <>
            <Header />
            <div className={`fixed left-1/2 top-0 z-50 w-lg -translate-x-1/2 border-4 border-[#233b1d] bg-[#f25a5a] p-4 text-white sm:p-6 transition-transform duration-150 ease-out ${showMessage ? "translate-y-0" : "-translate-y-full"}`}>
                <p>
                    You don't have enough coins to purchase this Pokémon.
                </p>
            </div>
            <main className="page-enter relative z-10 mx-auto w-full max-w-4xl space-y-4 p-3 sm:p-6">
                <section className="game-panel overflow-hidden rounded-2xl">
                    <div className="relative overflow-hidden border-b-4 border-[#233b1d] bg-[#7ccf63] px-2 py-2 flex flex-col gap-2 flex-row items-center justify-between sm:px-4 sm:py-3">

                        <div className="relative flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">

                            <Link
                                to="/home"
                                className="poke-button w-fit px-4 py-2 text-[10px] font-medium text-[#fff8db]"
                            >
                                Back to feed
                            </Link>
                        </div>
                        <div className="my-3">
                            Coins: <span className='font-semibold text-[#183618]'>{userCoins}</span>

                        </div>
                    </div>

                    <div className="grid gap-3  border-b-4 border-[#233b1d] bg-[#fcfbe9] p-4 grid-cols-3">
                        <div className="border-4 border-[#233b1d] bg-[#fffef5] p-4">
                            <p className="pixel-label text-xs uppercase tracking-[0.2em] text-[#4b6f35]">Collected</p>
                            <p className="pixel-title mt-2 text-xl text-[#183618]">{unownedCount}</p>
                        </div>
                        <div className="border-4 border-[#233b1d] bg-[#fffef5] p-4">
                            <p className="pixel-label text-xs uppercase tracking-[0.2em] text-[#4b6f35]">Missing</p>
                            <p className="pixel-title mt-2 text-xl text-[#183618]">{ownedCount}</p>
                        </div>
                        <div className="border-4 border-[#233b1d] bg-[#fffef5] p-4">
                            <p className="pixel-label text-xs uppercase tracking-[0.2em] text-[#4b6f35]">Total</p>
                            <p className="pixel-title mt-2 text-xl text-[#183618]">{totalPokemon}</p>
                        </div>
                    </div>

                    <div className="bg-[#f8f7de] p-4 sm:p-6">
                        {ownedPokemon.length > 0 ? (
                            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                                {ownedPokemon.map((pokemon) => (
                                    <article
                                        key={pokemon.id}
                                        className="group relative overflow-hidden border-4 border-[#233b1d] bg-linear-to-b from-[#fffef5] to-[#ebf4c1] p-4 shadow-[0_10px_0_rgba(35,59,29,0.14)] transition duration-200 "
                                    >
                                        <div className="absolute right-3 top-3 rounded-full border-2 border-[#233b1d] bg-[#fff8db] px-2 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#4b6f35]">
                                            #{pokemon.id}
                                        </div>

                                        <div className="flex items-center justify-center rounded-2xl border-4 border-[#233b1d] bg-[#fcfbe9] p-4">
                                            <img
                                                src={pokemon.image}
                                                alt={pokemon.name}
                                                className="h-28 w-28 object-contain transition duration-300 group-hover:scale-110"
                                            />
                                        </div>

                                        <div className="mt-4 space-y-2 w-full flex flex-col items-center justify-center">
                                            <p className="pixel-title text-sm text-[#183618]">{pokemon.name}</p>
                                            <div className="flex flex-wrap gap-1">
                                                {pokemon.types.map((type) => (
                                                    <span
                                                        key={type}
                                                        className="rounded-full border-2 border-[#233b1d] bg-[#fff8db] px-2 text-[10px] font-semibold uppercase text-[#4b6f35]"
                                                    >
                                                        {type}
                                                    </span>
                                                ))}
                                            </div>
                                            <div className="w-full flex items-center justify-center">
                                                <button>
                                                    <p className="poke-button w-full px-4 py-2 text-[15px] font-medium text-[#fff8db] cursor-pointer hover:scale-105 transition duration-200"
                                                        onClick={() => handlePurchase(pokemon.id, Math.floor(Math.pow(pokemon.id - 1, 1.83575)) * 10)}
                                                    >
                                                        {
                                                            Math.floor(Math.pow(pokemon.id - 1, 1.83575))*10
                                                        } Coins
                                                    </p>
                                                </button>

                                            </div>
                                        </div>
                                    </article>
                                ))}
                            </div>
                        ) : (
                            <div className="flex min-h-80 flex-col items-center justify-center gap-4 border-4 border-dashed border-[#233b1d] bg-[#fffef5] px-6 py-10 text-center">
                                <div className="sprite-glow flex h-20 w-20 items-center justify-center rounded-full border-4 border-[#233b1d] bg-[#fff8db] text-3xl">
                                    ✨
                                </div>
                                <div className="space-y-2">
                                    <p className="pixel-title text-lg text-[#183618]">No Pokémon collected yet</p>
                                    <p className="max-w-md text-sm leading-6 text-[#4b6f35]">
                                        Collect a level-up reward from the bell to start filling your Pokédex.
                                    </p>
                                </div>
                                <Link
                                    to="/me"
                                    className="secondary-button w-fit px-4 py-2 text-[10px] font-medium text-[#fefef5]"
                                >
                                    Open profile
                                </Link>
                            </div>
                        )}
                    </div>
                </section>
            </main>
        </>
    )
}

export default Shop
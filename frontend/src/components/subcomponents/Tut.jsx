import React from 'react'

function Tut() {
    const stps = [
        {
            id: 1,
            title: "Welcome to Echo",
            content: "Earn coins, level up, and collect Pokémon by interacting with the community."
        },
        {
            id: 2,
            title: "Post & Earn",
            content: "Create a post and earn 100 coins. Share your thoughts and get rewarded!"
        },
        {
            id: 3,
            title: "Like & Earn",
            content: "Like a post and earn 20 coins. Keep interacting with the community to earn more."
        },
        {
            id: 4,
            title: "Shop",
            content: "Earn Coins, level up, and unlock more Pokémon. Use your coins in the Pokémon Shop."
        },
        {
            id: 5,
            title: "Build Your Collection",
            content: "Spend your coins to collect Pokémon and build your ultimate collection. Gotta catch 'em all!"
        }
    ]

    return (
        <>
            <div className="page-enter relative z-10 min-h-screen w-screen grid grid-cols-1 gap-24 sm:p-20 p-12 bg-[#00000075]">
                <div className="h-full w-full flex justify-center items-center-12">
                    <div className="game-panel h-full w-full overflow-hidden p-4 sm:max-h-sm sm:max-w-10/12">

                        {/* Header */}
                        <div className="flex items-center justify-between border-b-4 border-[#233b1d] bg-[#5fb34b] px-4 py-3">
                            <p className="pixel-title text-sm text-[#fff8db]">
                                Tutorial
                            </p>

                        </div>
                        <div className="flex min-h-40 w-full flex-col items-center justify-center gap-3 px-4 py-6 text-center">
                            {stps.map((step) => (
                                <div key={step.id}>
                                    <p className="pixel-text text-lg text-start md:text-2xl leading-6 text-[#183618] mb-2.5">
                                        <span className="pixel-title text-md text-[#183618]">
                                            {step.id}.
                                        </span>
                                        {step.content}
                                    </p>
                                </div>
                            ))}

                        </div>

                    </div>
                </div>
            </div>
        </>
    )
}

export default Tut
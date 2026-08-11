import { React, useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom';

function Tutorial() {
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

  const [currentStep, setCurrentStep] = useState(1);
  const navigate = useNavigate();




  return (
    <>
      <div className="page-enter relative z-50 min-h-screen w-screen grid grid-cols-1 gap-24 sm:p-20 p-12 bg-[#00000075]">
        <div className="h-full w-full flex justify-center items-center-12">
          <div className="game-panel h-full w-full overflow-hidden p-4 sm:max-h-sm sm:max-w-10/12">

            {/* Header */}
            <div className="flex items-center justify-between border-b-4 border-[#233b1d] bg-[#5fb34b] px-4 py-3">
              <p className="pixel-title text-sm text-[#fff8db]">
                Tutorial
              </p>

              <p className="pixel-title text-sm text-[#fff8db]">
                {currentStep}/{stps.length}
              </p>
            </div>

            {/* Tutorial Content */}
            <div className="flex min-h-40 w-full flex-col items-center justify-center gap-3 px-4 py-6 text-center">

              <p className="pixel-title text-xl text-[#183618]">
                {stps[currentStep - 1].title}
              </p>
              <div className="h-1 w-full bg-[#233b1d] mb-10"></div>
              <p className="pixel-text text-2xl leading-6 text-[#183618]">
                {stps[currentStep - 1].content}
              </p>
              <div className="flex w-full items-center justify-between gap-4 mt-10">

                {currentStep > 1 && (
                  <button
                    onClick={() => setCurrentStep(currentStep - 1)}
                    className="flex items-center justify-center gap-2 rounded-md border-4 border-[#233b1d] bg-[#7fc8ff] px-3 py-2 text-sm text-[#183618] transition hover:bg-[#4f8ec7]"
                  >
                    Previous
                  </button>
                )}

                {currentStep < stps.length && (
                  <button
                    onClick={() => setCurrentStep(currentStep + 1)}
                    className="ml-auto flex items-center justify-center gap-2 rounded-md border-4 border-[#233b1d] bg-[#7fc8ff] px-3 py-2 text-sm text-[#183618] transition hover:bg-[#4f8ec7]"
                  >
                    Next
                  </button>
                )}

              </div>
              <div>
                {currentStep >= stps.length
                  &&
                  <button>
                    <div className="flex items-center justify-center gap-2 rounded-md border-4 border-[#233b1d] bg-[#7fc8ff] px-3 py-2 text-lg text-[#183618] transition hover:bg-[#4f8ec7]"
                      onClick={() => {
                        navigate('/login');
                      }}>
                      Login
                    </div>
                  </button>
                }
              </div>

            </div>

          </div>
        </div>
      </div>
    </>
  )
}

export default Tutorial
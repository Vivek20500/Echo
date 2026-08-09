import React from 'react'

function XpMeter({ user }) {
  const currentXp = user.experience ? user.experience:0;

  const prevLevelXp = user.level ? Math.floor(Math.pow(user.level-1,1.83575)):0;

  const nextLevelXp = user.level ? Math.floor(Math.pow(user.level,1.83575)):0;

  const xpPercentage = user.experience ? ((currentXp - prevLevelXp) / (nextLevelXp - prevLevelXp)) * 100: 0;
  const xpDiff= (nextLevelXp-currentXp)
  
  return (
    <div className="w-full rounded-lg bg-[#fcfdfd] p-1">
      <div>
        {user.experience && (
          <p className="pixel-label text-sm text-[#4b6f35]">Experience: {user.experience}</p>
        )}
      </div>
      <div className="w-full rounded-sm bg-[#09609a] ">
        <div className="h-2 rounded-sm bg-[#00b3ff]" style={{ width: `${xpPercentage}%` }}>
        </div>
      </div>
        {user.level && (
          <div className="flex justify-between">

              <p className="pixel-label text-[#4b6f35]">{user.level}</p>
              <p className="pixel-label text-sm text-[#4b6f35]">{currentXp}/{nextLevelXp}</p>
              <p className="pixel-label text-[#4b6f35]">{user.level+1}</p>
          </div>
        )}
    </div>

  )
}

export default XpMeter
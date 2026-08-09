import React from 'react'

function Error() {
  return (
    <div className='page-enter relative z-10 flex min-h-screen items-center justify-center px-4'>
      <div className='game-panel p-6 text-center'>
        <div className='pixel-title text-2xl text-[#183618]'>Error</div>
        <p className='pixel-text mt-2 text-sm text-[#4b6f35]'>That page is not available.</p>
      </div>
    </div>
  )
}

export default Error

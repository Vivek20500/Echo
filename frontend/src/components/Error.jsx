import React from 'react'

function Error() {
  return (
    <div className='page-enter flex min-h-screen items-center justify-center px-4'>
      <div className='rounded-lg p-6 text-center glass-panel'>
        <div className='text-3xl font-semibold text-white'>Error</div>
        <p className='mt-2 text-sm text-slate-400'>That page is not available.</p>
      </div>
    </div>
  )
}

export default Error

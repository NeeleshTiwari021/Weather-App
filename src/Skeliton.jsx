import React from 'react'

const Skeliton = () => {
  return (
    <div className='animate-pulse text-center'>
        <div className='h-5 bg-gray-700 rounded w-32 mx-auto mb-4'></div>

        <div className=' h-8 bg-gray-700 rounded w-24 mx-auto mb-2'></div>
        <div className=' h-4 bg-gray-700 rounded w-20 mx-auto mb-2'></div>

        <div className=' grid grid-cols-2 gap-4'>
            <div className=' bg-gray-800 p-3 rounded-xl border border-gray-700'>
                <div className='h-3 bg-gray-700 rounded w-16 mb-2'></div>
                <div className='h-4 bg-gray-600 rounded w-12'></div>
            </div>

            <div className=' bg-gray-800 p-3 rounded-xl border border-gray-700'>
                <div className='h-3 bg-gray-700 rounded w-16 mb-2'></div>
                <div className='h-4 bg-gray-600 rounded w-12'></div>
            </div>

            <div className=' bg-gray-800 p-3 rounded-xl border border-gray-700'>
                <div className='h-3 bg-gray-700 rounded w-16 mb-2'></div>
                <div className='h-4 bg-gray-600 rounded w-12'></div>
            </div>

            <div className=' bg-gray-800 p-3 rounded-xl border border-gray-700'>
                <div className='h-3 bg-gray-700 rounded w-16 mb-2'></div>
                <div className='h-4 bg-gray-600 rounded w-12'></div>
            </div>

            <div className=' bg-gray-800 p-3 rounded-xl border border-gray-700'>
                <div className='h-3 bg-gray-700 rounded w-16 mb-2'></div>
                <div className='h-4 bg-gray-600 rounded w-12'></div>
            </div>

            <div className=' bg-gray-800 p-3 rounded-xl border border-gray-700'>
                <div className='h-3 bg-gray-700 rounded w-16 mb-2'></div>
                <div className='h-4 bg-gray-600 rounded w-12'></div>
            </div>
        </div>
    </div>
  )
}

export default Skeliton
import React from 'react'

const Card = () => {
    const handleRefresh = () => {
        window.location.reload();
    };
    return (
        <div className='flex justify-between'>
            <h1 className='text-5xl font-bold'>Blud Images</h1>
            <button className="hover:bg-gray-300 bg-white text-black p-3 rounded-3xl text-2xl" onClick={handleRefresh}>Refresh</button>
        </div>
    )
}

export default Card
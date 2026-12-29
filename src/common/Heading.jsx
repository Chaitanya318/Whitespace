import React from 'react'

const Heading = ({Text, color}) => {
  return (
    <div className='mt-11'>
        <h1 className={`font-bold text-3xl md:text-5xl lg:text-6xl text-${color}`}>{Text}</h1>
        <div className='flex justify-center items-center'>
            <img className='w-sm md:w-full' src="/Vector.png" alt="" />
        </div>
    </div>
  )
}

export default Heading


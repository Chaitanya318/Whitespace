import React, { useState } from 'react'

const ClientCard = ({image}) => {

  return (
    <div className='Clientcard group w-72 h-80 md:w-80 md:h-96 bg-[#4f9cf9] hover:bg-white text-white hover:text-black hover:shadow-2xl mt-10 rounded-2xl transition-all cursor-pointer'>
       <div className='flex p-2 md:p-4'>
        <img className='group-hover:hidden' src="/VectorWhite.png" alt="" />
        <img className='group-hover:hidden' src="/VectorWhite.png" alt="" />
        <img className='hidden group-hover:block' src="/VectorBlue.png" alt="" />
        <img className='hidden group-hover:block' src="/VectorBlue.png" alt="" />
       </div>
       <div>
        <p className='px-2 md:px-4'>Whitepate is designed as a collaboration tool for businesses that is a full project management solution.</p>
       </div>
       <div className='flex justify-center items-center mt-4 py-4 md:py-8'>
          <div className={`w-3/4 items-center px-12 h-0.5 bg-white group-hover:bg-black`}></div>
       </div>
       <div className='w-full mt-4 flex'>
        <div className='w-1/3 flex justify-center items-center'>
          <img className='size-14 md:size-16' src={image} alt="" />
        </div>
        <div className='w-2/3 flex flex-col gap-3 '>
            <h3>Oberon Shaw, MCH</h3>
            <p>Head of Talent Acquisition, North America</p>
        </div>
       </div>
    </div>
  )
}

export default ClientCard
import React from 'react'
import PrimaryButton from '../common/PrimaryButton'

const Why = () => {
  return (
    <div className='w-full bg-[#043873] pl-2 md:pl-0 flex md:justify-center md:items-start'>
        <div className=' flex flex-col md:text-center md:justify-center md:items-center py-6 md:mt-16 gap-2'>
          <h1 className='text-white w-60 font-bold text-3xl md:text-5xl md:w-2xl md:px-0 mt-2'>Try Whitepace <br /> today</h1>
          <p className='text-white text-sm px-2 md:text-lg md:px-0 mt-2'>Get started for free. <br /> Add your whole team as your need grow.</p>
          {/* add button */}
          <PrimaryButton text={"Try Taskey free"}/>

          <p className='text-white font-medium text-sm px-2 md:text-lg md:px-0 mt-2'>on a big team? Contact sales</p>

          <div className='flex mt-2 gap-2 py-2 px-2 justify-start md:justify-center items-center md:gap-4 md:px-0'>
             <img className='size-10 md:size-12' src="/appleLOGO.png" alt="apple" />
             <img className='size-10 md:size-12' src="/windowLOGO.png" alt="window" />
             <img className='size-10 md:size-12' src="/androidLOGO.png" alt="android" />
          </div>
        </div>
    </div>
  )
}

export default Why

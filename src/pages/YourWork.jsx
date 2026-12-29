import React from 'react'
import Heading from '../common/Heading'
import PrimaryButton from '../common/PrimaryButton'

const YourWork = () => {
  return (
    <div className='w-full flex justify-center items-center bg-[#043873]'>
      <div className='w-72 h-120 md:w-355 md:h-73 my-24 flex flex-col md:justify-center md:items-center gap-5'>
        <Heading Text={"Your work, everywhere you are"} color={"white"}/>
        <p className='md:w-3xl md:text-center text-white'>Access your notes from your computer, phone or tablet by synchronising with various services, including whitepace, Dropbox and OneDrive. The app is available on Windows, macOS, Linux, Android and iOS. A terminal app is also available!</p>
        <PrimaryButton text={"Try Taskey"}/>
      </div>
    </div>
  )
}

export default YourWork

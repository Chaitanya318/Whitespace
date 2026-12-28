import React from 'react'
import { ArrowRight } from "lucide-react" 

const PrimaryButton = ({text}) => {
  return (
    <button className='flex w-44 justify-center items-center bg-[#4F9CF9] text-white font-bold cursor-pointer px-4 py-3 rounded-xl'>
        {text}
        <ArrowRight />
    </button>
  )
}

export default PrimaryButton
import React from 'react'
import { ArrowRight } from "lucide-react" 

const PrimaryButton = ({text}) => {
  return (
    <button className='flex w-56 justify-center items-center bg-[#4F9CF9] hover:bg-blue-500 text-white font-bold cursor-pointer px-4 py-3 rounded-xl gap-3'>
        {text}
        <ArrowRight />
    </button>
  )
}

export default PrimaryButton
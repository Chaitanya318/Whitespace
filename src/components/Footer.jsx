import React from 'react'

const Footer = () => {
  return (
    <footer className='bg-[#043873] w-full pt-8'>
      <div className='w-full p-2 md:px-6'>
        <div className='w-full flex flex-col gap-8 md:flex-row md:gap-3'>
          <div className='flex  flex-col pl-2 md:pl-0  gap-2 md:w-1/5 w-full '>
            <img className='w-42.5 md:h-10 md:size-50 object-contain' src="/Logo (1).png" alt="" />
            <p className='text-white text-sm w-60'>whitepace was created for the new ways we live and work. We make a better workspace around the world</p>
          </div>
          <div className='flex flex-col pl-2 md:pl-0 md:w-1/5 '>
            <h3 className='font-bold text-white text-2xl'>Product</h3>
            <ul>
              <li><a className='text-white hover:text-yellow-500' href="#">Overview</a></li>
              <li><a className='text-white hover:text-yellow-500' href="#">Pricing</a></li>
              <li><a className='text-white hover:text-yellow-500' href="#">Customer stories</a></li>
            </ul>
          </div>
          <div className='flex flex-col pl-2 md:pl-0 md:w-1/5 '>
            <h3 className='font-bold text-white text-2xl'>Resources</h3>
            <ul>
              <li><a className='text-white hover:text-yellow-500' href="#">Blog</a></li>
              <li><a className='text-white hover:text-yellow-500' href="#">Guides & tutorials</a></li>
              <li><a className='text-white hover:text-yellow-500' href="#">Help center</a></li>
            </ul>
          </div>
          <div className='flex flex-col pl-2 md:pl-0 md:w-1/5 '>
            <h3 className='font-bold text-white text-2xl'>Company</h3>
            <ul>
              <li><a className='text-white hover:text-yellow-500' href="#">About us</a></li>
              <li><a className='text-white hover:text-yellow-500' href="#">Careers</a></li>
              <li><a className='text-white hover:text-yellow-500' href="#">Media kit</a></li>
            </ul>
          </div>
          <div className='flex flex-col pl-2 md:pl-0 md:w-1/5 '>
            <h2 className='font-bold text-white text-2xl'>Try It Today</h2>
            <p className='w-60  text-white'>Get started for free.Add your whole team as your needs grow.</p>
            {/* button */}

          </div>
        </div>
        <div className='flex flex-col items-start md:flex-row md:justify-center md:items-center gap-6 mt-12 pl-2 pb-8 md:pl-0'>
          <select className='bg-transparent text-white' name="language" id="">
            <option className='text-black' value="English">English</option>
            <option className='text-black' value="Marathi">Marathi</option>
            <option className='text-black' value="Hindi">Hindi</option>
            <option className='text-black' value="Tamil">Tamil</option>
          </select>
          <a className='text-white' href="#">Terms & privacy</a>
          <p className='text-white'>Security</p>
          <p className='text-white'>Status</p>
          <p className='text-white'>©2021 Whitepace LLC.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
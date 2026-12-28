import React from 'react'
import Heading from '../common/Heading'
import ClientCard from '../common/ClientCard'
import { clients } from '../data/data'

const Clients = () => {
  return (
    <div className='bg-white w-full pb-8 flex flex-col items-center justify-start'>
      <Heading Text={"What Our Clients Says"}/>
      <div className='grid grid-cols-1 md:grid-cols-3 md:gap-8'>
        {
          clients.map((client, index)=>(
            <ClientCard key={index} image={client.image}/>
          ))
        }
      </div>
    </div>
  )
}

export default Clients

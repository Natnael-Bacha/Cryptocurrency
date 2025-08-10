import React from 'react'
import img from '../Images/crypto.png'
const EmailSubscription = () => {
  return (
    <div className='flex flex-col  gap-2 py-10 lg:py-8  lg:gap-0 lg:flex lg:flex-row items-center justify-center  mb-25 bg-[#F8FAFD] mt-25 '>
      <div className='w-8/10 lg:w-1/2  '>
        <div className='mb-8'>
            <p className='text-2xl font-bold mb-4'>Stay on top of crypto. All the time, any time.</p>
        <p className='text-sm' >Please keep me updated by email with the latest crypto news, research findings, reward programs,
            events updates, coin listings and more information from Vibranium.
        </p>
        </div>
        
        <div className='flex flex-row gap-1'>
             <div className='w-100 h-12 border-1 rounded-md'>
     <input type="text" placeholder='Enter your email adress'  className='w-full h-full border-none outline-none px-2'/>
        </div>
        <div className='flex flex-row items-center justify-center w-35 h-12 rounded-md bg-black'> 
              <p className='text-white text-center'>Subscribe</p>
        </div>
        </div>
       
      </div>

      
        <img src={img} alt="" className='w-75 h-75 object-cover'  />
      
    </div>
  )
}

export default EmailSubscription

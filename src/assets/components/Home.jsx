import React from 'react'
import {motion} from 'motion/react'
const Home = () => {
  return (
        <div className='w-full h-full home flex flex-col justify-center items-center'>
        <motion.div

        initial={{
            opacity: 0,
            y: 100
        }}

        whileInView={{
              y: 0,
              opacity: 100
        }}

        transition={{
         duration: 2,
        }}
        className="text-white md:text-center text-left welcome text-4xl w-7/10 md:w-full md:text-6xl font-extrabold mt-60 md:mt-70 mb-60 md:mb-100 ">
        <p> Hello, Welcome to Vibranium</p>
        </motion.div>
        <motion.div
        
      initial={{ opacity: 0 , y: 10}}
      whileInView={{ opacity: 1 , y: 0}}
      transition={{
        duration:1,   
        
      }}
        className=''>
            <p className='text-white text-2xl  md:w-full md:text-5xl font-extrabold'>The Ultimate Crypto Market Hub!</p>
        </motion.div>
        <div className='w-150 h-150  mt-15 text-center flex flex-col justify-start items-center'>
            <motion.p 
                 initial={{ opacity: 0 , y: 20}}
      whileInView={{ opacity: 1 , y: 0}}
      transition={{
        duration:1,   
        
      }}
            className='text-white text-sm w-1/2 md:w-full md:text-xl font-lighter'>
               Dive into the future of finance with Vibranium, 
               your go-to platform for real-time cryptocurrency prices, 
               market insights, and everything blockchain. Whether you're tracking Bitcoin, 
               Ethereum, or the latest altcoin, we bring you instant updates, powerful analytics, 
               and a seamless experience — all in one place.</motion.p> 

              
                   <div className="relative group">
      {/* Glow effect */}
      <div className="mt-10 absolute h-15  inset-0 rounded-lg blur-lg opacity-85 group-hover:opacity-100 transition duration-300 bg-[#261D89]"></div>

      {/* Button itself */}
       <div className='relative cursor-pointer w-50 h-15 top-2 rounded-2xl bg-gradient-to-r from-[#040312] to-[#261D89] mt-10 flex flex-col items-center justify-center'>
                        <p className='text-white'>Read More</p>
               </div>
    </div> 

      <div className='flex flex-col items-center justify-center mt-15 w-1/2 md:w-full '>
        <p className='text-white md:text-4xl text-2xl    md:w-full'>Stay ahead of the market — all your crypto data in one place</p>
         <div className='relative cursor-pointer w-50 h-15 top-2 rounded-2xl bg-[#261D89] mt-10 flex flex-col items-center justify-center'>
                        <p className='text-white'>Get Started</p>
               </div>
      </div>
        </div>
    </div>
  )
}

export default Home

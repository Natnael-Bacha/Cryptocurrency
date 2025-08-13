import React from 'react'
import {color, motion} from 'motion/react'
import { Link } from 'react-router';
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
           
               <div className='flex flex-col md:flex md:flex-row  items-center justify-center gap-4'>
                <motion.div
                initial={{
                  x: -100
                }}
                whileInView={{
                  x:0
                }}
                transition={{
                  duration: 1,
                }}
                
                className='w-40 h-40 rounded-3xl shadow-2xs text-gray-400 border-1 bg-[#261D89]/30 flex flex-row items-center justify-center' >
                       <p className='text-2xl text-white opacity-100 font-bold'>Track 100+ Coins</p>
                 </motion.div>

                 <motion.div 
                 
                 initial={{
                  y: 100
                 }}
                 whileInView={{
                  y: 0
                 }}

                 transition={{
                  duration: 1
                 }}

                 className='w-40 h-40 rounded-3xl shadow-2xs text-gray-400 border-1 bg-[#261D89]/30 flex flex-row items-center justify-center' >
                       <p className='text-2xl text-white opacity-100 font-bold'>Live Market Data</p>
                      </motion.div>

                <motion.div 
                
                initial={{
                  x: 100
                }}
                whileInView={{
                  x:0
                }}
                transition={{
                  duration: 1,
                }}
                className='w-40 h-40 rounded-3xl shadow-2xs text-gray-400 border-1 bg-[#261D89]/30 flex flex-row items-center justify-center' >
                       <p className='text-2xl text-white opacity-100 font-bold'>Instant Market Data</p>
                      </motion.div>
               </div>
                      
              
                   <div className="relative group mt-20 ">



      <Link to="/Coins">
      <div className='relative cursor-pointer w-50 h-15 top-2 rounded-2xl bg-gradient-to-r from-[#040312] to-[#261D89] mt-10 mb-8 flex flex-col items-center justify-center' >
                        <p className='text-white'>Get Started</p>
               </div>
      </Link>
       
    </div> 

      
        </div>
    </div>
  )
}

export default Home

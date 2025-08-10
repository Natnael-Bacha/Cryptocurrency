import React from 'react'
import imgone from '../Images/coin.jpg'
import imgtwo from '../Images/circuit-board.jpg'
import imgthree from '../Images/new.jpg'
import imgfour from '../Images/rename.jpg'
const Articles = () => {
  return (
    <div className='px-4'>
      <p className='text-3xl font-bold mb-4'>Featured Articles</p>
      <div className=' flex flex-col md:grid md:grid-cols-2 lg:flex lg:flex-row gap-2 items-center justify-center justify-items-center'>
      <a href="https://www.coingecko.com/learn/how-to-trade-memecoins" target='blank'>
         <div className='w-75 h-95 rounded-md shadow-2xs border-1 border-[#EFF2F5] cursor-pointer'>
       <img src={imgone} alt="" className='rounded-tr-md rounded-tl-md h-45 w-full object-cover'/>
       <p className='text-sm font-semibold text-[#64748B] px-2 mt-6'>Trading</p>
       <p className='text-2xl font-bold  px-2'>How to trade meme coins?</p>
       
      </div>
      </a>


        <a href="https://www.coingecko.com/learn/types-of-meme-coins-crypto" target='blank'>
         <div className='w-75 h-95 rounded-md shadow-2xs border-1 border-[#EFF2F5] cursor-pointer'>
       <img src={imgtwo} alt="" className='rounded-tr-md rounded-tl-md h-45 w-full object-cover'/>
       <p className='text-sm font-semibold text-[#64748B] px-2 mt-6'>Guides</p>
       <p className='text-2xl font-bold  px-2'>What Are Meme Coins and Types of Meme Coins?</p>
       
      </div>
      </a>



        <a href="https://www.coingecko.com/learn/what-are-celebrity-tokens-crypto" target='blank'>
         <div className='w-75 h-95 rounded-md shadow-2xs border-1 border-[#EFF2F5] cursor-pointer'>
       <img src={imgthree} alt="" className='rounded-tr-md rounded-tl-md h-45 w-full object-cover'/>
       <p className='text-sm font-semibold text-[#64748B] px-2 mt-6'>Guides</p>
       <p className='text-2xl font-bold  px-2'>What Are Celebrity Tokens in Crypto?</p>
       
      </div>
      </a>



        <a href="https://www.coingecko.com/learn/what-is-xrp-ripple" target='blank'>
         <div className='w-75 h-95 rounded-md shadow-2xs border-1 border-[#EFF2F5] cursor-pointer'>
       <img src={imgfour} alt="" className='rounded-tr-md rounded-tl-md h-45 w-full object-cover'/>
       <p className='text-sm font-semibold text-[#64748B] px-2 mt-6'>Coins & Tokens</p>
       <p className='text-2xl font-bold  px-2'>What Is XRP (Ripple)? A Beginner-Friendly Guide?</p>
       
      </div>
      </a>

     </div>
                      <a href="https://www.coingecko.com/learn" target='blank'><div className='flex flex-row items-center justify-center mt-10 '><div className='w-50 h-8 font-bold bg-[#EFF2F5] flex flex-row items-center justify-center rounded-sm shadow-2xs'>See More Articles</div></div>   </a>  
    </div>
  )
}

export default Articles

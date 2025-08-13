import React from 'react'

const Footer = () => {
  return (
    <div>
        <div className='bg-[#EFF2F5] flex flex-col gap-y-3  lg:flex lg:flex-row px-4 py-25 mt-40 items-center justify-center lg:items-baseline'>
            <div className='flex flex-col w-3/4 md:w-1/3 mr-15 ml-10 mb-8'>
              <p className='font-bold text-3xl'>Vibranium</p>
              <p className='text-sm mt-2'>
                CoinGecko provides a fundamental analysis of the crypto market. 
                In addition to tracking price, volume and market capitalisation, 
                CoinGecko tracks community growth, open-source code development, 
                major events and on-chain metrics.
              </p>
            </div>
            <div className='grid grid-cols-2 gap-y-5'> <div className='flex flex-col ml-8'>
                 <ul>
                 <li className='font-bold'>Resources</li>
                 <li className='font-light text-[#64748B] mt-3 text-sm'>Crypto News</li>
                 <li className='font-light text-[#64748B] mt-3 text-sm'>Bitcoin Treasury</li>
                 <li className='font-light text-[#64748B] mt-3 text-sm'>Crypto Heatmap</li>
                 <li className='font-light text-[#64748B] mt-3 text-sm'>Crypto API</li>
                 </ul>
            </div>

            <div className='flex flex-col ml-8'>
                       <ul>
                        <li className='font-bold'>Request Form</li>
                        <li className='font-light text-[#64748B] mt-3 text-sm'>Advertising</li>
                        <li className='font-light text-[#64748B] mt-3 text-sm'>Candy Rewards Listing</li>
                        <li className='font-light text-[#64748B] mt-3 text-sm'>Help Center</li>
                        <li className='font-light text-[#64748B] mt-3 text-sm'>Bug Bounty</li>
                        <li className='font-light text-[#64748B] mt-3 text-sm'>FAQ</li>
                       </ul>
            </div>

            <div className='flex flex-col ml-8'>
                     <ul>
                      <li className='font-bold'>About Us</li>
                      <li className='font-light text-[#64748B] mt-3 text-sm'>Carrers</li>
                      <li className='font-light text-[#64748B] mt-3 text-sm'>Branding Guide</li>
                      <li className='font-light text-[#64748B] mt-3 text-sm'>Methodology</li>
                      <li className='font-light text-[#64748B] mt-3 text-sm'>Disclaimer</li>
                      <li className='font-light text-[#64748B] mt-3 text-sm'>Terms of Service</li>
                      <li className='font-light text-[#64748B] mt-3 text-sm'> Privacy Policy</li>
                      <li className='font-light text-[#64748B] mt-3 text-sm'>Ad Policy</li>
                      <li className='font-light text-[#64748B] mt-3 text-sm'>Cookie Preferences</li>
                      <li className='font-light text-[#64748B] mt-3 text-sm'>Trust Center</li>
                     </ul>
            </div>
            <div className='flex flex-row ml-8'>
               <ul>
                <li className=' font-bold'>X/Twitter</li>
                <li className='font-light text-[#64748B] mt-3 text-sm'>Telegram Chat</li>
                <li className='font-light text-[#64748B] mt-3 text-sm'>Telegram News</li>
                <li className='font-light text-[#64748B] mt-3 text-sm'>Instagram</li>
                <li className='font-light text-[#64748B] mt-3 text-sm'>Reddit</li>
                <li className='font-light text-[#64748B] mt-3 text-sm'>Discord</li>
                <li className='font-light text-[#64748B] mt-3 text-sm'>Facebook</li>
               </ul>
            </div>
        </div></div>
           
    </div>
  )
}

export default Footer

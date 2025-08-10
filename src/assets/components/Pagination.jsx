import React from 'react'

const Pagination = ({totalPosts, postsPerPage, setCurrentPage, currentPage}) => {
    let pages = [];

    for(let i = 1; i <= Math.ceil(totalPosts/postsPerPage); i++){
          pages.push(i);
    }
  return (
    <div className='flex flex-row items-center justify-center gap-5'>
      {pages.map((page, index) =>(
        <div  key={index} onClick={()=> setCurrentPage(page)} className={` ${page == currentPage ? 'bg-black , text-white' : 'bg-white'} border-1 border-[#919192] w-6 h-6  rounded-full`}> <p className='text-center cursor-pointer'>{page}</p></div>
      ))}
    </div>
  )
}

export default Pagination

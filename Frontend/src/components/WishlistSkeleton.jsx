import React from 'react'

const WishlistSkeleton = () => {
const skeleton=Array.from({length:10})
   return (
    <div>
{/* main div */}
       <div className="w-full min-h-80  px-2 sm:px-5 md:px-10 lg:px-20 py-10 bg-[#01060D]">
<div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-5 gap-5 h-full">
{
skeleton.map((_,index)=>{
return(
<div key={index} className="h-fit w-full relative group  rounded-2xl flex flex-col cursor-pointer overflow-hidden animate-pulse bg-[#0D151E]">

<div className="h-45 w-full overflow-hidden rounded-t-2xl">
</div>
<div className="bg-[#0D151E]">
<div className="flex flex-col p-3 gap-1">
<p className='h-4 w-3/4 bg-gray-700 rounded'></p>
<p className='h-4 w-1/3 bg-gray-700 rounded'></p>
<p className='h-4 w-1/2 bg-gray-700 rounded'></p>
</div>
</div>
</div>
)
})
}
</div>

</div>
    </div>
  )
}

export default WishlistSkeleton

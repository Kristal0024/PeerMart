import React from 'react'

const ProductDetailSkeleton = () => {
  return (
    <div>
{/* main div */}
      <div className="w-full min-h-screen animate-pulse bg-[#01060D]">
{/* product top section */}
<div className="h-fit w-full flex px-5 lg:px-20 py-10 gap-5 lg:gap-10 shadow-[0px_1px_3px_1px_rgba(0,0,0,0.15)] mb-1 items-center md:flex-row flex-col">
{/* images */}
<div className="sm:w-100 md:w-120 lg:w-130  gap-2 flex justify-center h-fit">
{/* thumbnails */}
<div className="hidden lg:flex flex-col gap-2">
<div className=" h-20 w-20 bg-[#0D151E]"></div>
<div className=" h-20 w-20 bg-[#0D151E]"></div>
<div className=" h-20 w-20 bg-[#0D151E]"></div>
<div className=" h-20 w-20 bg-[#0D151E]"></div>
<div className=" h-20 w-20 bg-[#0D151E]"></div>
</div>
{/* main image */}
<div className="sm:h-60 sm:w-60 md:h-90 md:w-90 lg:h-110 lg:w-110  border-gray-500 bg-[#0D151E] rounded-lg ">
</div>
</div>
{/* product information */}
<div className="sm:w-[90%] md:w-[60%] flex flex-col gap-10  px-2 h-fit">
{/* title */}
<div className="h-8 bg-[#0D151E] rounded"></div>
{/* price */}
<div className="h-6 bg-[#0D151E] rounded w-32"></div>
{/* condition */}
<div className="h-6 bg-[#0D151E] wounded w-48"></div>
{/* description */}
   <div className="space-y-2">
            <div className="h-4 w-full bg-[#0D151E] rounded" />
            <div className="h-4 w-5/6 bg-[#0D151E] rounded" />
            <div className="h-4 w-2/3 bg-[#0D151E] rounded" />
          </div>
{/* loaction */}
 <div className="h-5 w-28 bg-[#0D151E] rounded items-center" />
{/* buttons */}
<div className="flex flex-col w-full gap-10 items-center">
<div className="w-[70%] h-10 rounded bg-[#0D151E]"></div>
<div className="w-[70%] h-10 rounded bg-[#0D151E]"></div>
</div>
</div>
</div>
</div>
{/* tabs section */}
<div className="w-full h-fit bg-gray-100 px-5 py-5 sm:px-5 sm:py-5 md:px-15 md:py-10 lg:px-25 lg:py-15">
<div className="flex flex-col bg-white h-fit shadow-[0px_0px_4px_1px_rgba(0,0,0,0.15)] rounded-sm">
<div className='flex gap-2 sm:gap-5 px-5 py-5 sm:px-12 sm:py-5'>
<div className="h-5 w-24 bg-gray-200 rounded" />
            <div className="h-5 w-20 bg-gray-200 rounded" />
            <div className="h-5 w-20 bg-gray-200 rounded" />
            <div className="h-5 w-20 bg-gray-200 rounded" />
</div>
</div>
<div className="flex items-center justify-center">
<hr className='w-[95%] border-gray-400' />
</div>
{/* description skeleton */}
<div className="p-2 sm:p-10 ">
<div className="h-4 w-full rounded bg-gray-200"></div>
<div className="h-4 w-full rounded bg-gray-200"></div>
<div className="h-4 w-full rounded bg-gray-200"></div>
<div className="h-4 w-full rounded bg-gray-200"></div>
<div className="h-4 w-full rounded bg-gray-200"></div>
</div>
</div>

    </div>
  )
}

export default ProductDetailSkeleton

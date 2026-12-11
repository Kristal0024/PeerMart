import { Search,MapPin,ShieldCheck,Leaf } from 'lucide-react'
import React from 'react'

const Bg = () => {
  return (
    <div>
      <div className="relative w-full min-h-120 bg-[#00070C] overflow-hidden">
<img className='w-full h-full absolute inset-0 object-cover opacity-55' src="/Effect.png" alt="" />
<img className='z-10 absolute right-[-1%] top-1/2 -translate-y-1/2 w-[60%]  drop-shadow-[-2px_-5px_5px_rgba(236,72,153,0.1)] 
max-lg:w-[55%]
max-md:w-[65%]
max-md:right-[-10%]
            max-md:opacity-60
            max-sm:w-[90%]
            max-sm:right-[-20%]
            max-sm:opacity-30
' src="/removebg.png" alt="" />
{/* decorative text */}
<div className="absolute z-11 top-15 text-white right-[7%] text-2xl font-caveat -rotate-10 flex flex-col items-center
 max-lg:right-[10%]
            max-md:right-[8%]
 max-md:top-10
            max-sm:hidden">

<h1 className='tracking-wider realtive'>Local Deals</h1>
<h1 className='tracking-wide'>Real People</h1>
 <svg viewBox="0 0 100 10" className="mt-0 w-25 -rotate-3" fill="none">
  <path d="M0 8 Q50 0 100 8" stroke="#f168ad" strokeWidth="2" strokeLinecap="round" />
</svg>
<svg viewBox="0 0 100 10" className="mt-0 w-15 -rotate-10" fill="none">
  <path d="M0 8 Q50 0 100 8" stroke="#f168ad" strokeWidth="3" strokeLinecap="round" />
</svg>

</div>
{/* main content */}
<div className="absolute top-0 px-2 sm:px-0 sm:left-5 md:left-10 lg:left-20 z-11  text-white w-full sm:w-[50%] md:w-[50%] lg:w-[40%] min-h-120 flex flex-col gap-8 py-10">
<div className="flex py-2 items-center justify-center rounded-2xl w-70 sm:w-70 md:w-100  gap-2 bg-linear-to-r from-purple-900/25 to-blue-800/25 text-sm font-medium sm:text-base">
<MapPin/>
Local Marketplace <span className='h-1 w-1 bg-white rounded-full'></span> Nepal
</div>
<h1 className='text-2xl w-80 sm:text-3xl sm:w-120 md:text-4xl md:w-140 lg:text-5xl font-semibold lg:w-150'>Give <span className='bg-linear-to-r from-blue-800 to-purple-700 bg-clip-text text-transparent font-semibold'>Pre-Loved</span> items a New Home</h1>
<div className="w-full sm:w-150 flex flex-col gap-2">
<p className='text-sm sm:text-base'>Buy & Sell Second Hand items with People nearby.</p>
<p className='text-sm sm:text-base'>Support Your community, save money and reduce waste.</p>
</div>
<div className="border border-gray-500 w-[90%] sm:w-full h-13 sm:h-15 text-white flex rounded sm:rounded-xl justify-between bg-white/5">
<div className="flex min-w-0 flex-1 p-3 items-center gap-2">
<Search className='shrink-0'/>
<input className='min-w-0 flex-1 outline-none placeholder:text-sm sm:placeholder:text-base' type="text" placeholder='What are you looking for ?' spellCheck={false} />
</div>
<button className=' h-full rounded sm:rounded-xl w-20 md:w-30 text-sm sm:text-base cursor-pointer bg-linear-to-r from-blue-900 to-purple-600 shrink-0'>Search</button>
</div>
<div className="flex w-full sm:w-150 items-center justify-around text-sm sm:text-base">
<span className='flex flex-col text-center sm:flex-row w-auto gap-2 items-center justify-center border-0 sm:border-r pr-2 sm:pr-5'><MapPin className='text-red-600'/><p>Find nearby sellers</p></span>
<span className='flex flex-col text-center sm:flex-row gap-2 items-center border-0 sm:border-r pr-2 pl-2 sm:pr-5 sm:pl-5'><ShieldCheck className='text-gray-300'/><p>Safe & trusted</p></span>
<span className='flex flex-col text-center sm:flex-row gap-2 items-center pl-2 sm:pl-5'><Leaf className='text-green-500'/><p>A greener tomorrow</p></span>
</div>
</div>
</div>
    </div>
  )
}

export default Bg

import React from 'react'
import { FaFacebookF } from "react-icons/fa";
import { GrInstagram } from "react-icons/gr";
import { FaLinkedinIn } from "react-icons/fa6";
import AuraBackground from './AuraBackground';


const Footer = () => {
  return (
    <div>
<AuraBackground variant='smoke'>
      <div className=" h-fit px-2 md:px-10 lg:px-20 text-white flex flex-col pb-10 z-0!">
<div className="py-10">
<h1 className='text-xl font-medium pb-2'>PeerMart</h1>
<p>Buy & Sell Pre-loved items with peoples nearby.</p>
</div>
<div className="flex justify-between items-center flex-col lg:flex-row ">
<div className="grid grid-cols-2 sm:flex gap-x-6 gap-y-8 lg:gap-10 flex-wrap w-full lg:w-4/5 justify-between">
<div className="flex flex-col sm:items-start items-center gap-2 [&_h3]:font-semibold [&_ul]:flex [&_ul]:flex-col [&_ul]:gap-2">
<h3>Buy</h3>
<ul className=' [&_li]:w-fit [&_li]:border-b [&_li]:border-transparent [&_li]:hover:border-white [&_li]:transition-all [&_li]:duration-300 [&_li]:cursor-pointer [&_li]:text-sm sm:[&_li]:text-base flex items-center sm:items-start'>
<li className=''>Browse Items</li>
<li>Categories</li>
<li>Search</li>
<li>Popular items</li>
</ul>
</div>
<div className="flex flex-col sm:items-start items-center gap-2 [&_h3]:font-semibold [&_ul]:flex [&_ul]:flex-col [&_ul]:gap-2">
<h3>Sell</h3>
<ul className=' [&_li]:w-fit [&_li]:border-b [&_li]:border-transparent [&_li]:hover:border-white [&_li]:transition-all [&_li]:duration-300 [&_li]:cursor-pointer [&_li]:text-sm sm:[&_li]:text-base flex items-center sm:items-start'>
<li>Sell an item</li>
<li>How to Sell</li>
<li>Selling Tips</li>
</ul>
</div>
<div className="flex flex-col sm:items-start items-center gap-2 [&_h3]:font-semibold [&_ul]:flex [&_ul]:flex-col [&_ul]:gap-2">
<h3>Support</h3>
<ul className=' [&_li]:w-fit [&_li]:border-b [&_li]:border-transparent [&_li]:hover:border-white [&_li]:transition-all [&_li]:duration-300 [&_li]:cursor-pointer [&_li]:text-sm sm:[&_li]:text-base flex items-center sm:items-start'>
<li>Help center</li>
<li>Contact Us</li>
<li>FAQs</li>
</ul>
</div>
<div className="flex flex-col sm:items-start items-center gap-2 [&_h3]:font-semibold [&_ul]:flex [&_ul]:flex-col [&_ul]:gap-2">
<h3>About</h3>
<ul className=' [&_li]:w-fit [&_li]:border-b [&_li]:border-transparent [&_li]:hover:border-white [&_li]:transition-all [&_li]:duration-300 [&_li]:cursor-pointer [&_li]:text-sm sm:[&_li]:text-base [&_li]:whitespace-nowrap flex items-center sm:items-start'>
<li>About PeerMart</li>
<li>How PeerMart Works</li>
<li>Terms & Conditions</li>
<li>Privacy Policy</li>
</ul>
</div>
<div className="flex flex-col sm:items-start items-center gap-2 [&_h3]:font-semibold [&_ul]:flex [&_ul]:flex-col [&_ul]:gap-2">
<h3>Trust & Safety</h3>
<ul className=' [&_li]:w-fit [&_li]:border-b [&_li]:border-transparent [&_li]:hover:border-white [&_li]:transition-all [&_li]:duration-300 [&_li]:cursor-pointer [&_li]:text-sm sm:[&_li]:text-base [&_li]:whitespace-nowrap flex items-center sm:items-start'>
<li>Safety Guidelines</li>
<li>Report a Listing</li>
<li>Community Guidelines</li>
</ul>
</div>
</div>
<div className="flex flex-col gap-10 lg:w-1/5 mt-10 lg:mt-0 items-center">
<h1 className='font-medium text-base tracking-wider'>FIND US ON</h1>
<div className="flex gap-8">
<FaFacebookF className='cursor-pointer hover:text-[#1877F2] transition-all duration-300' size={25} />
<GrInstagram className='cursor-pointer hover:text-[#E1306C] transition-all duration-300' size={26} />
<FaLinkedinIn className='cursor-pointer hover:text-[#0a66c2] transition-all duration-300' size={29} />
</div>
</div>
</div>
</div>
</AuraBackground>
<AuraBackground variant='concrete'>
<div className=" sm:h-15 w-full py-2 sm:py-0 px-5 lg:px-20 flex sm:flex-row flex-col  items-center sm:gap-10 gap-2">
<p className='text-xs text-gray-600'>copyright © 2026 PeerMart</p>
<p className='text-xs text-gray-600 cursor-pointer'>Privacy Policy</p>
<p className='text-xs text-gray-600 cursor-pointer'>Terms of service</p>
</div>
</AuraBackground>
    </div>
  )
}

export default Footer

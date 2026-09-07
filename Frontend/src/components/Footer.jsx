import React from 'react'
import { FaFacebookF } from "react-icons/fa";
import { GrInstagram } from "react-icons/gr";
import { FaLinkedinIn } from "react-icons/fa6";

const Footer = () => {
  return (
    <div>
      <div className="bg-[#222222] h-fit px-10 lg:px-20 text-white flex flex-col pb-10">
<div className="py-10">
<h1 className='text-xl font-medium pb-2'>PeerMart</h1>
<p>Buy & Sell Pre-loved items with peoples nearby.</p>
</div>
<div className="flex justify-between flex-col lg:flex-row ">
<div className="flex gap-10 lg:gap-10 flex-wrap w-full lg:w-4/5 justify-between">
<div className="flex flex-col gap-2 [&_h3]:font-semibold [&_ul]:flex [&_ul]:flex-col [&_ul]:gap-2">
<h3>Buy</h3>
<ul className=' [&_li]:w-fit [&_li]:border-b [&_li]:border-transparent [&_li]:hover:border-white [&_li]:transition-all [&_li]:duration-300 [&_li]:cursor-pointer'>
<li className=''>Browse Items</li>
<li>Categories</li>
<li>Search</li>
<li>Popular items</li>
</ul>
</div>
<div className="flex flex-col gap-2 [&_h3]:font-semibold [&_ul]:flex [&_ul]:flex-col [&_ul]:gap-2">
<h3>Sell</h3>
<ul className=' [&_li]:w-fit [&_li]:border-b [&_li]:border-transparent [&_li]:hover:border-white [&_li]:transition-all [&_li]:duration-300 [&_li]:cursor-pointer'>
<li>Sell an item</li>
<li>How to Sell</li>
<li>Selling Tips</li>
</ul>
</div>
<div className="flex flex-col gap-2 [&_h3]:font-semibold [&_ul]:flex [&_ul]:flex-col [&_ul]:gap-2">
<h3>Support</h3>
<ul className=' [&_li]:w-fit [&_li]:border-b [&_li]:border-transparent [&_li]:hover:border-white [&_li]:transition-all [&_li]:duration-300 [&_li]:cursor-pointer'>
<li>Help center</li>
<li>Contact Us</li>
<li>FAQs</li>
</ul>
</div>
<div className="flex flex-col gap-2 [&_h3]:font-semibold [&_ul]:flex [&_ul]:flex-col [&_ul]:gap-2">
<h3>About</h3>
<ul className=' [&_li]:w-fit [&_li]:border-b [&_li]:border-transparent [&_li]:hover:border-white [&_li]:transition-all [&_li]:duration-300 [&_li]:cursor-pointer'>
<li>About PeerMart</li>
<li>How PeerMart Works</li>
<li>Terms & Conditions</li>
<li>Privacy Policy</li>
</ul>
</div>
<div className="flex flex-col gap-2 [&_h3]:font-semibold [&_ul]:flex [&_ul]:flex-col [&_ul]:gap-2">
<h3>Trust & Safety</h3>
<ul className=' [&_li]:w-fit [&_li]:border-b [&_li]:border-transparent [&_li]:hover:border-white [&_li]:transition-all [&_li]:duration-300 [&_li]:cursor-pointer'>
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
<div className="h-15 w-full bg-white px-5 lg:px-20 flex items-center gap-10">
<p className='text-xs text-gray-600'>copyright © 2026 PeerMart</p>
<p className='text-xs text-gray-600'>Privacy Policy</p>
<p className='text-xs text-gray-600'>Terms of service</p>
</div>
    </div>
  )
}

export default Footer

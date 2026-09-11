import React from 'react'
import { TextAlignJustify,Bell,ShoppingCart,UserRound,Search } from 'lucide-react';
import {Tooltip} from 'react-tooltip'
import {Link} from 'react-router'
import AuraBackground from './AuraBackground';

const Header = () => {
  return (
    <div>
  <AuraBackground>
    <div className="w-full flex flex-col md:flex-row md:items-center p-4 lg:px-20 border-b border-gray-400">
<div className="flex flex-wrap text-white justify-between w-full">
{/* Logo */}
<div className="flex items-center order-1">
<Link to="/"><h2 className='text-xl font-medium cursor-pointer'>PeerMart</h2></Link>
</div>
{/* Search */}
<div className="w-full md:w-auto flex justify-center items-center order-3 md:order-2 mt-3 md:mt-0">
<div className="w-full sm:w-140 md:w-100 lg:w-120
    
    xl:w-125
    h-12
    flex items-center gap-2 p-2
    rounded-3xl bg-transparent border border-gray-400">
<input className='leading-none h-full outline-none px-2 sm:px-4 bg-transparent text-gray-300 flex-1 placeholder:text-gray-400 pb-1 placeholder:text-sm' type="text" placeholder='Search anything' name='search'/>
<div className="bg-gray-500 w-px h-6"></div>
<button className='flex items-center justify-center px-0 sm:px-2 cursor-pointer'><Search className='text-white' strokeWidth={1.5}/></button>
</div>
</div>
{/* icons */}
<div className="flex gap-1 md:gap-3 items-center order-2 md:order-3 justify-center lg:gap-4">
<Link to="/login">
<button className='hidden text-base lg:block cursor-pointer border-b border-transparent hover:border-white transition-all duration-500'>Log in</button>
</Link>
<Link to="/signup"><button className='hidden text-base lg:block cursor-pointer border-b border-transparent hover:border-white transition-all duration-500'>Sign up</button></Link>
<span data-tooltip-id="cart-tooltip" data-tooltip-content="cart"  className='cursor-pointer border border-transparent hover:border-white/5 hover:shadow-[inset_0_0_12px_rgba(255,255,255,0.08)] hover:bg-white/5 hover:backdrop-blur-xl p-2 rounded-full transition-all duration-500'>
<ShoppingCart strokeWidth={1.5} /></span>
<Tooltip id='cart-tooltip' place='bottom' positionStrategy="fixed"/>
<span data-tooltip-id="notification-tooltip" data-tooltip-content="notifications" className='cursor-pointer border border-transparent hover:border-white/5 hover:shadow-[inset_0_0_12px_rgba(255,255,255,0.08)] hover:bg-white/5 hover:backdrop-blur-xl p-2 rounded-full transition-all duration-500'>
<Bell strokeWidth={1.5}/>
</span>
<Tooltip id="notification-tooltip" place='bottom' positionStrategy="fixed"/>
<span data-tooltip-id="profile-tooltip" data-tooltip-content="Profile" className='cursor-pointer border border-transparent hover:border-white/5 hover:shadow-[inset_0_0_12px_rgba(255,255,255,0.08)] hover:bg-white/5 hover:backdrop-blur-xl p-2 rounded-full transition-all duration-500'>
<UserRound strokeWidth={1.5}/></span>
<Tooltip id='profile-tooltip' place='bottom' positionStrategy="fixed"/>
<span className='cursor-pointer lg:hidden rounded-full'><TextAlignJustify strokeWidth={1.5} /></span>
</div>
</div>
</div>
</AuraBackground>
    </div>
  )
}

export default Header

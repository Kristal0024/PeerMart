import React,{useState,useEffect, useContext} from 'react'
import axios from "axios"
import { LoaderCircle,Heart,Smartphone, Laptop, Shirt, Armchair, Gamepad2, BookOpen, LayoutGrid, MoveRight, MapPin, Bike, Car, Tractor, Dumbbell, Volleyball } from 'lucide-react';
import { Link } from 'react-router';
import Bg from '@/components/Bg';
import WishlistContext from '@/context/WishlistContext';

const API_URL=import.meta.env.VITE_API_URL

const Home = () => {
const {wishlist, removeFromWishlist, addToWishlist,processing}=useContext(WishlistContext)

const categories=[
{
link:"Mobiles",
to:"/electronics/mobiles",
icon:<Smartphone size={30} strokeWidth={1.5}/>,
},
{
link:"Laptops",
to:"/electronics/laptops",
icon:<Laptop size={30} strokeWidth={1.5}/>,
},
{
link:"Fashion",
to:"/fashion",
icon:<Shirt size={30} strokeWidth={1.5}/>,
},
{
link:"Home & living",
to:"/home-living",
icon:<Armchair size={30} strokeWidth={1.5}/>,
},
{
link:"Gaming",
to:"/gaming",
icon:<Gamepad2 size={30} strokeWidth={1.5}/>,
},
{
link:"Books",
to:"/books",
icon:<BookOpen size={30} strokeWidth={1.5}/>,
},
{
link:"Sports & Outdoors",
to:"/sports-outdoor",
icon:<Volleyball size={30} strokeWidth={1.5}/>,
},
{
link:"Vehicles",
to:"/vehicles",
icon:<Tractor size={30} strokeWidth={1.5}/>,
}
]

//stores fetched data
const[data,setData]=useState([])
//stores errors 
const[error,setError]=useState("")
const[loading,setLoading]=useState(true)
const fetchData=async()=>{
try{
setLoading(true)
const res=await axios.get(`${API_URL}/products`)
setData(res.data)
}
catch(error){
console.log(error)
setError(error.message)
}finally{
setLoading(false)
}
}
useEffect(()=>{
fetchData()
},[])

if(error){
return <div className="w-full h-screen flex items-center justify-center">Something went wrong...</div>
}

  return (
    <div>
<div>
<Bg/>
<div className="flex flex-col bg-[#040B10] px-2 sm:px-5 md:px-10 lg:px-20 py-10 border-t border-gray-700">
{/* category */}
<div className="flex flex-col gap-5">
<div className="flex justify-between text-white">
<h1 className='text-xl font-semibold tracking-wide'>Shop by Category</h1>
<Link to="/products"><p className='flex gap-2 text-sm items-center cursor-pointer text-purple-400'>View all <span><MoveRight width={18}/></span></p></Link>
</div>
<div className="grid grid-cols-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-5">
{
categories.map((value,index)=>{
return(
<Link className='flex items-center justify-center' key={index} to={`/products${value.to}`}>
<div className="w-22 h-20 sm:w-35 sm:h-25 border border-gray-600 flex flex-col items-center justify-center text-white rounded-2xl gap-2 hover:bg-white/2 cursor-pointer">
<span className='text-purple-400 '>{value.icon}</span>
<p className='text-xs sm:text-sm text-center'>{value.link}</p>
</div>
</Link>
)
})
}
</div>

{
loading ? (
<>
{/* Featured Products skeleton */}
      <div className="py-5 min-h-64">
<div className="mb-5">
<h1 className='text-xl font-semibold tracking-wide text-white'>Featured Products</h1>
</div>
<div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-5">
{
[1,2,3,4,5,6].map((_,index)=>{
return(
<div key={index} className="h-fit w-full relative group  rounded-xl flex flex-col cursor-pointer overflow-hidden">

{/* Heart icon */}
<div className="absolute top-2 opacity-80 hover:opacity-100  right-2 w-10 h-10 border flex items-center justify-center rounded-full shadow-[inset_0_0_12px_rgba(255,255,255,0.08)] border-black/5 z-10 ">
</div>

{/* card content skeleton */}
<div className="h-35 w-full overflow-hidden rounded-t-lg bg-gray-700 animate-pulse">

</div>
<div className="bg-[#0D151E]">
<div className="flex flex-col p-3 gap-1">

<p className='w-15 h-4 bg-gray-700 animate-pulse'></p>
<p className='w-10 h-4 bg-gray-700 animate-pulse'></p>
<p className='w-12 h-4 bg-gray-700 animate-pulse'></p>
</div>
</div>

</div>
)
}
)
}
</div>
</div>
</>
):(
<>
{/* Featured Products */}
      <div className="py-5 min-h-64">
<div className="mb-5">
<h1 className='text-xl font-semibold tracking-wide text-white'>Featured Products</h1>
</div>
<div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-5">
{
data.slice(0,6).map((value)=>{
return(
<div key={value.id} className="h-fit w-full relative group  rounded-xl flex flex-col cursor-pointer overflow-hidden">
{/* Heart icon */}
<div onClick={()=>{

if(processing[value.id]) return

const wishlistItem=wishlist.find((item)=>String(item.productId)===String(value.id))
if(wishlistItem){
removeFromWishlist(wishlistItem.id,value.id)
}else{
addToWishlist(value.id)
}
}} 
className="absolute top-2 opacity-80 hover:opacity-100  right-2 w-10 h-10 border flex items-center justify-center rounded-full hover:bg-black/5 shadow-[inset_0_0_12px_rgba(255,255,255,0.08)] border-black/5 hover:backdrop-blur-xl z-10 transition-all duration-300 ease-in-out">
<Heart className={wishlist.some((item)=>String(item.productId)===String(value.id))?"fill-red-600 text-red-700":"text-white"} strokeWidth={2}/>
</div>

{/* card content */}
<Link to={`/product/${value.id}`} >
<div className="h-35 w-full overflow-hidden rounded-t-lg">
<img src={value.images?.[0]||"/placeholder.jpg"} alt={value.title} className='h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 transform-gpu' />
</div>
<div className="bg-[#0D151E]">
<div className="flex flex-col p-3 text-white gap-1">

<p className='text-sm line-clamp-1'>{value.title}</p>
<p className='text-sm font-semibold'>{`Rs ${value.price}`}</p>
<p className='line-clamp-2 text-sm font-medium text-gray-300 flex items-center gap-2'><MapPin size={18}/>{value.location}</p>
</div>
</div>
</Link>
</div>
)
}
)
}
</div>
</div>
</>
)
}


</div>

</div>
</div>

    </div>
  )
}

export default Home

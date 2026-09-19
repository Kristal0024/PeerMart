import React,{useState,useEffect} from 'react'
import axios from "axios"
import { LoaderCircle,Heart,Smartphone, Laptop, Shirt, Armchair, Gamepad2, BookOpen, LayoutGrid, MoveRight, MapPin } from 'lucide-react';
import { Link } from 'react-router';
import Bg from '@/components/Bg';

const Home = () => {

const categories=[
{
link:"Mobiles",
to:"/mobiles",
icon:<Smartphone size={30} strokeWidth={1.5}/>,
},
{
link:"Laptops",
to:"/laptops",
icon:<Laptop size={30} strokeWidth={1.5}/>,
},
{
link:"Fashion",
to:"/fashion",
icon:<Shirt size={30} strokeWidth={1.5}/>,
},
{
link:"Home & living",
to:"/Home & living",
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
to:"/sports & outdoor",
icon:<Smartphone size={30} strokeWidth={1.5}/>,
},
{
link:"Others",
to:"/others",
icon:<LayoutGrid size={30} strokeWidth={1.5}/>,
}
]

//stores fetched data
const[data,setData]=useState([])
//stores errors 
const[error,setError]=useState("")
const[loading,setLoading]=useState(true)
const fetchdata=async()=>{
try{
setLoading(true)
const res=await axios.get("https://dummyjson.com/products")
setData(res.data.products)
setLoading(false)
}
catch(error){
console.log(error)
setError(error.message)
}finally{
setLoading(false)
}
}
useEffect(()=>{
fetchdata()
},[])

if(error){
return
}

  return (
    <div>
{
loading && <div className="w-full h-screen flex flex-col items-center justify-center">
<LoaderCircle className='animate-spin' />
<p>Processing...</p>
</div>
}
<div>
<Bg/>
</div>
<div className="flex flex-col bg-[#040B10] px-2 sm:px-5 md:px-10 lg:px-20 py-10 border-t border-gray-700">
{/* category */}
<div className="flex flex-col gap-5">
<div className="flex justify-between text-white">
<h1 className='text-xl font-semibold tracking-wide'>Shop by Category</h1>
<p className='flex gap-2 text-sm items-center cursor-pointer text-purple-400'>View all <span><MoveRight width={18}/></span></p>
</div>
<div className="grid grid-cols-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-5">
{
categories.map((value,index)=>{
return(
<div key={index} className="w-29 h-20 sm:w-35 sm:h-25 border border-gray-600 flex flex-col items-center justify-center text-white rounded-2xl gap-2 hover:bg-white/2 cursor-pointer">
<span className='text-purple-400 '>{value.icon}</span>
<p className='text-xs sm:text-sm'>{value.link}</p>
</div>
)
})
}
</div>
{/* Featured Products */}
      <div className="py-5 min-h-64">
<div className="mb-5">
<h1 className='text-white'>Featured Products</h1>
</div>
<div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-5">
{
data.filter((value)=>value.rating>=4).slice(0,6).map((value)=>{
return(
<div key={value.id} className="h-fit w-full relative group border border-gray-400 rounded-xl flex flex-col cursor-pointer overflow-hidden">
{/* Heart icon */}
<div className="absolute top-2 opacity-80 hover:opacity-100  right-2 w-10 h-10 border flex items-center justify-center rounded-full hover:bg-black/5 shadow-[inset_0_0_12px_rgba(255,255,255,0.08)] border-black/5 hover:backdrop-blur-xl z-10 transition-all duration-300 ease-in-out">
<Heart strokeWidth={2} className='text-white'/>
</div>

{/* card content */}
<Link to={`/product/${value.id}`} >
<div className="h-35 w-full overflow-hidden rounded-t-2xl">
<img src={value.thumbnail} alt="" className='h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-105 transform-gpu' />
</div>
<div className="bg-[#0D151E]">
<div className="flex flex-col p-3 text-white gap-1">

<p className='text-sm line-clamp-1'>{value.title}</p>
<p className='text-sm font-semibold'>{`$ ${value.price}`}</p>
<p className='line-clamp-2 text-sm font-medium text-gray-300 flex items-center gap-2'><MapPin size={18}/>Butwal</p>
</div>
</div>
</Link>
{/* <div className="w-full p-3 bg-[#1E1E1E] rounded-b-2xl shadow-[2px_0px_0px_1px_rgba(128,128,128,0.25)]">
<button className='cursor-pointer border w-full py-1 flex items-center justify-center text-sm font-semibold bg-white rounded-lg hover:bg-white/80 transition-all duration-300'>Message</button>
</div> */}
</div>
)
}
)
}
</div>
</div>
</div>

</div>
    </div>
  )
}

export default Home

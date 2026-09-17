import React,{useState,useEffect} from 'react'
import axios from "axios"
import { LoaderCircle,Heart } from 'lucide-react';
import { Link } from 'react-router';

const Home = () => {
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
      <div className=" px-2 sm:px-10 md:px-20 py-5 min-h-64">
<div className="grid grid-cols-4 gap-5 justify-center">
{
data.map((value)=>{
return(
<div key={value.id} className="relative group border border-gray-400 rounded-2xl flex flex-col cursor-pointer overflow-hidden">
<div className="absolute top-3 right-4 w-10 h-10 border border-transparent group-hover:opacity-100 flex items-center justify-center rounded-full hover:bg-black/5 hover:shadow-[inset_0_0_12px_rgba(255,255,255,0.08)] hover:border-black/5 hover:backdrop-blur-xl z-10 transition-all duration-300 opacity-0 ease-in-out">
<Heart strokeWidth={2} className='text-red-600'/>
</div>
<Link to={`/product/${value.id}`} >
<div className="h-55 w-full overflow-hidden rounded-t-2xl">
<img src={value.thumbnail} alt="" className='h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-105 transform-gpu' />
</div>
<div className="bg-[#171717]">
<div className="flex p-3 text-white">
<div className="">
<p className='text-base font-semibold line-clamp-1'>{value.title}</p>
<p className='line-clamp-2 text-sm font-medium text-gray-300'>{value.description}</p>
</div>
<p className='text-sm font-semibold'>{`Price:$${value.price}`}</p>
</div>
</div>
</Link>
<div className="w-full p-3 bg-[#1E1E1E] rounded-b-2xl shadow-[2px_0px_0px_1px_rgba(128,128,128,0.25)]">
<button className='cursor-pointer border w-full py-1 flex items-center justify-center text-sm font-semibold bg-white rounded-lg hover:bg-white/80 transition-all duration-300'>Message</button>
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

export default Home

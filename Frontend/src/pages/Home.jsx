import React,{useState,useEffect} from 'react'
import axios from "axios"
import { LoaderCircle } from 'lucide-react';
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
console.log(value)
return(
<Link to={`/product/${value.id}`}  key={value.id}>
<div className="border rounded-2xl p-2 flex flex-col cursor-pointer group">
<img src={value.thumbnail} alt="" className='group-hover:scale-105 transition-all duration-500' />
<div className="flex justify-between items-center">
<div className="">
<p>{value.title}</p>
<p>{`Price:$${value.price}`}</p>
</div>
<div className="">
<button className='cursor-pointer'>Message</button>
</div>
</div>
</div>
</Link>
)
})
}
</div>
</div>
    </div>
  )
}

export default Home

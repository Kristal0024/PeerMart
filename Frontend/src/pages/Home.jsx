import React,{useState,useEffect} from 'react'
import axios from "axios"

const Home = () => {
const[data,setData]=useState([])
const[error,setError]=useState("")
const fetchdata=async()=>{
try{
const res=await axios.get("https://dummyjson.com/carts")
setData(res.data.carts)
}
catch(error){
console.log(error)
setError(error)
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
      <div className="px-20 py-5 min-h-64">
{
data.slice(0,4).map((value)=>{
return(
<div key={value.id} className="grid grid-cols-4 gap-5 justify-center">
{
value.products.map((product,index)=>{
return(
<div key={`${value.id}-${product.id}-${index}`} className="border rounded-2xl p-2 flex flex-col cursor-pointer group">
<img src={product.thumbnail} alt="" className='group-hover:scale-105 transition-all duration-500' />
<div className="flex justify-between items-center">
<div className="">
<p>{product.title}</p>
<p>{`Price:$${product.price}`}</p>
</div>
<div className="">
<button className='cursor-pointer'>Message</button>
</div>
</div>
</div>
)
})
}
</div>
)
})
}
</div>
    </div>
  )
}

export default Home

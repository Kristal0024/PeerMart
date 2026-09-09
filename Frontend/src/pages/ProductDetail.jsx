import axios from 'axios'
import { LoaderCircle } from 'lucide-react'
import React,{useState,useEffect} from 'react'
import { useParams } from 'react-router'
import { Star,MapPin } from 'lucide-react';


const ProductDetail = () => {
const[product,setProduct]=useState(null)
const[loading,setLoading]=useState(true)
const[activetab,setActivetab]=useState("description")
const {id}=useParams()
const fetchdata=async()=>{
try{
setLoading(true)
const res=await axios.get(`https://dummyjson.com/products/${id}`)
setProduct(res.data)
}catch(error){
console.log(error)
}finally{
setLoading(false)
}
}
useEffect(()=>{
window.scrollTo(0,0)
fetchdata()
},[id])
if(loading){
return(
<div className="w-full h-screen flex flex-col items-center justify-center">
<LoaderCircle className='animate-spin' />
<p>Processing...</p>
</div>
)
}

  return (
    <div>
<div className="w-full min-h-screen">
<div className="h-fit w-full flex px-20 py-10 gap-10 shadow-[0px_1px_3px_1px_rgba(0,0,0,0.15)] mb-1">
<div className="w-[40%] flex gap-2 h-fit">
<div className="flex flex-col gap-2">
<div className="h-20 w-20 border bg-gray-100"></div>
<div className="h-20 w-20 border bg-gray-100"></div>
</div>
<div className="h-110 w-110 border border-gray-500 bg-gray-100 rounded-lg ">
<img className='h-full w-full object-contain rounded-lg' src={product.thumbnail} alt={product.title} />
</div>
</div>
<div className="w-[60%] flex flex-col gap-10  px-2 h-fit">
<h1>{product.title}</h1>
<p>{`Price:$${product.price}`}</p>
<p>{`Used . good condition`}</p>
<p>{product.description}</p>
<p className='flex gap-2'><MapPin className='text-red-600'/><span>Butwal</span> </p>
<div className="flex flex-col w-full gap-10 items-center">
<button className='border w-[70%] py-2 rounded-sm cursor-pointer
  border-[#2563EB]
  text-[#2563EB]
  hover:bg-[#EFF6FF]
  transition-all
  duration-300'>Message Seller</button>
<button className='border w-[70%] py-2 rounded-sm cursor-pointer
  bg-[#2563EB]
  text-white
    hover:bg-[#1D4ED8]
  transition-all
  duration-300'>Buy Now</button>
</div>
</div>
</div>
<div className="w-full h-fit bg-gray-100 px-25 py-15">
<div className="flex flex-col bg-white h-fit shadow-[0px_0px_4px_1px_rgba(0,0,0,0.15)] rounded-sm">
<div className="">
<ul className='flex gap-5 px-12 py-5 [&_li]:cursor-pointer [&_li]:font-semibold'>
<li className='' onClick={()=>setActivetab("description")}>Description</li>
<li className='' onClick={()=>setActivetab("details")}>Details</li>
<li onClick={()=>setActivetab("reviews")}>Reviews</li>
<li onClick={()=>setActivetab("seller")}>Seller</li>
</ul>
</div>
<div className="flex items-center justify-center">
<hr className='w-[95%]' />
</div>
<div className="p-10">
{
activetab=="description" && (
<div className="">
<p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Perspiciatis suscipit rem fuga deleniti minus nemo, sequi optio, harum nostrum voluptatem, ipsum odio inventore excepturi? Quo ab maxime pariatur animi suscipit, fugit temporibus repellat! Suscipit quas, molestiae eos aut fuga ad numquam quidem veniam asperiores quaerat facere inventore totam, accusamus laudantium! Quibusdam sit perspiciatis accusamus commodi necessitatibus porro, libero provident repellat. Facilis eaque qui distinctio consectetur eos! Atque facere ex molestiae accusamus architecto quas magni veritatis eos fuga! Ea, libero molestias nulla porro corporis accusantium optio nostrum commodi sint sed iste et officiis. Iusto ratione eius illum maxime obcaecati provident facilis!</p>
</div>
)
}
{
activetab=="details" && (
<div className="flex flex-col gap-2">
<p>{`Specification:`} Lorem ipsum dolor, sit amet consectetur adipisicing elit. Asperiores assumenda dolorum esse unde nostrum, tenetur, voluptatibus fugit accusantium, alias provident quis. Vitae aspernatur officia veniam deleniti quisquam modi, iste distinctio. </p>
<p>{`Condition:Good`}</p>
<p>{`Usage/Age:1year`}</p>
<p>{`What's Included:`}</p>
</div>
)
}
{
activetab=="reviews" && (
<div className="">

</div>
)
}
</div>
</div>
</div>
</div>
    </div>
  )
}

export default ProductDetail

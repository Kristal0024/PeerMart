import axios from 'axios'
import { LoaderCircle } from 'lucide-react'
import React,{useState,useEffect} from 'react'
import { useParams } from 'react-router'
import { Star,MapPin } from 'lucide-react';
import ProductDetailSkeleton from '../components/ProductDetailSkeleton';

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

const API_URL=import.meta.env.VITE_API_URL


const ProductDetail = () => {
const[product,setProduct]=useState(null)
const[loading,setLoading]=useState(true)
const[activetab,setActivetab]=useState("description")
const[ImageIndex,setImageIndex]=useState(0)
const[api,setApi]=useState()
const {id}=useParams()
const fetchdata=async()=>{
try{
setLoading(true)
const res=await axios.get(`${API_URL}/products/${id}`)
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

useEffect(()=>{
if(!product)return;
const interval=setInterval(()=>{
setImageIndex((prevIndex)=>{
if(prevIndex===product.images.length-1){
return 0
}
return prevIndex+1;
})
},6000)
return ()=> clearInterval(interval)
},[product])

  return (
    <div>
{
loading ? 
(<ProductDetailSkeleton/>):(
<div className="w-full min-h-screen bg-[#01060D]">
<div className="h-fit w-full flex px-5 lg:px-20 py-10 gap-5 lg:gap-10 shadow-[0px_1px_3px_1px_rgba(0,0,0,0.15)] mb-1 items-center md:flex-row flex-col">
<div className="sm:w-100 md:w-120 lg:w-130  gap-3 flex justify-center h-fit">
<div className="flex flex-col gap-2">
{
product.images.map((image,index)=>{
return(
<div key={index} onClick={()=>api?.scrollTo(index)} className="hidden lg:block h-20 w-20 rounded shadow-[1px_1px_3px_1px_rgba(0,0,0,0.25)] cursor-pointer">
<img src={image} alt="" className='h-full w-full object-cover rounded' />
</div>
)
})
}

</div>
<div className="sm:h-60 sm:w-60 md:h-90 md:w-90 lg:h-110 lg:w-110 
                shadow-[0px_1px_5px_1px_rgba(0,0,0,0.25)] 
                 rounded-lg overflow-hidden bg-[#01060D]">

  <Carousel setApi={setApi} className="h-full w-full">

    <CarouselContent className="h-full">

      {product.images.map((image, index) => (
        <CarouselItem key={index} className="h-full basis-full">

          <div className="h-full w-full flex items-center justify-center">
            <img
              src={image}
              alt={`${product.title} ${index + 1}`}
              className="block h-full w-full object-cover rounded-lg"
            />
          </div>

        </CarouselItem>
      ))}

    </CarouselContent>

    <CarouselPrevious className="left-2" />
    <CarouselNext className="right-2" />

  </Carousel>

</div>
</div>
<div className="sm:w-[90%] md:w-[60%] flex flex-col gap-10  px-2 h-fit text-white">
<h1>{product.title}</h1>
<p>{`Price:Rs ${product.price}`}</p>
<p>{`Used . good condition`}</p>
<p>{product.description}</p>
<p className='flex gap-2'><MapPin className='text-red-600'/><span>{product.location}</span> </p>
<div className="flex flex-col w-full gap-10 items-center">
<button className='border w-[70%] py-2 rounded-sm cursor-pointer
  border-[#2563EB]
  text-[#2563EB]
  hover:text-[#EFF6FF]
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
<div className="w-full h-fit bg-[#050A13] px-5 py-5 sm:px-5 sm:py-5 md:px-15 md:py-10 lg:px-25 lg:py-15">
<div className="flex flex-col bg-[#081018] h-fit shadow-[0px_0px_4px_1px_rgba(0,0,0,0.15)] rounded-sm">
<div className="text-white">
<ul className='flex gap-2 sm:gap-5 px-5 py-5 sm:text-base sm:px-12 sm:py-5 [&_li]:cursor-pointer [&_li]:font-semibold'>
<li className={activetab=="description"?"underline underline-offset-25 transition-all duration-500":""} onClick={()=>setActivetab("description")}>Description</li>
<li className={activetab=="details"?"underline underline-offset-25 transition-all duration-500":""}  onClick={()=>setActivetab("details")}>Details</li>
<li className={activetab=="reviews"?"underline underline-offset-25 transition-all duration-500":""}  onClick={()=>setActivetab("reviews")}>Reviews</li>
<li className={activetab=="seller"?"underline underline-offset-25 transition-all duration-500":""}  onClick={()=>setActivetab("seller")}>Seller</li>
</ul>
</div>
<div className="flex items-center justify-center">
<hr className='w-[95%] border-gray-400' />
</div>
<div className="p-2 sm:p-10 bg-[#081018]">
{activetab == "description" && (
  <div className="">
    <p className="text-sm md:text-base text-gray-600 leading-7">
      Lorem ipsum dolor sit, amet consectetur adipisicing elit.
      Perspiciatis suscipit rem fuga deleniti minus nemo, sequi optio,
      harum nostrum voluptatem, ipsum odio inventore excepturi?
      Quo ab maxime pariatur animi suscipit, fugit temporibus repellat!
      Suscipit quas, molestiae eos aut fuga ad numquam quidem veniam
      asperiores quaerat facere inventore totam, accusamus laudantium!
      Quibusdam sit perspiciatis accusamus commodi necessitatibus porro,
      libero provident repellat.
    </p>
  </div>
)}
{activetab == "details" && (
  <div className="flex flex-col gap-6">

    {/* Specification */}
    <div>
      <h3 className="font-semibold text-gray-900 mb-2">
        Specification
      </h3>

      <p className="text-sm leading-relaxed text-gray-700">
        Lorem ipsum dolor, sit amet consectetur adipisicing elit.
        Asperiores assumenda dolorum esse unde nostrum, tenetur,
        voluptatibus fugit accusantium, alias provident quis.
      </p>
    </div>

    {/* Basic Details */}
    <div className="flex flex-col border border-gray-600 rounded-xl overflow-hidden">

      <div className="flex justify-between px-4 py-3 border-b border-gray-500">
        <span className="text-sm text-gray-700">
          Condition
        </span>

        <span className="text-sm font-medium text-gray-900">
          Good
        </span>
      </div>

      <div className="flex justify-between px-4 py-3">
        <span className="text-sm text-gray-700">
          Usage / Age
        </span>

        <span className="text-sm font-medium text-gray-900">
          1 year
        </span>
      </div>

    </div>

    {/* What's Included */}
    <div>
      <h3 className="font-semibold text-gray-900 mb-2">
        What's Included
      </h3>

      <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
        <li>Original box</li>
        <li>Charger</li>
        <li>User manual</li>
      </ul>
    </div>

  </div>
)}
{activetab == "reviews" && (
  <div className="flex flex-col">

    {product.reviews.map((value, index) => (
      <div
        key={index}
        className="flex flex-col gap-3 p-4 border-b border-gray-200"
      >

        {/* Name + Stars */} 
        <div className="flex items-center gap-5">
          <p className="font-semibold text-gray-900">
            {value.reviewerName}
          </p>

          <div className="flex gap-0.5">
            {[1,2,3,4,5].map((star) => (
              <Star
                key={star}
                size={17}
                fill={star <= value.rating ? "currentColor" : "none"}
                className={
                  star <= value.rating
                    ? "text-yellow-400"
                    : "text-gray-300"
                }
              />
            ))}
          </div>
        </div>

        {/* Comment */}
        <p className="text-sm text-gray-700 leading-relaxed">
          {value.comment}
        </p>

        {/* Rating + Date */}
        <div className="flex justify-between text-xs text-gray-500">
          <span>{value.rating}/5</span>

          <span>
            {new Date(value.date).toLocaleDateString()}
          </span>
        </div>

      </div>
    ))}

  </div>
)}
</div>
</div>
</div>
</div>
)

}
    </div>
  )
}

export default ProductDetail

import WishlistContext from '@/context/WishlistContext'
import axios from 'axios'
import { Heart, MapPin } from 'lucide-react'
import React, { useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router'

const API_URL=import.meta.env.VITE_BAKEND_URL

const CategoryProducts = () => {
const{wishlist,removeFromWishlist,addToWishlist,processing}=useContext(WishlistContext)
const[products,setProducts]=useState([])

const{category,subcategory}=useParams()

const fetchdata=async()=>{
const res=await axios.get(`${API_URL}/products/getproducts`)
setProducts(res.data.products)
console.log(res)
}

useEffect(()=>{
fetchdata()
},[])

const filterProducts=products.filter((product)=>{
if(subcategory){
return(
product.category.toLowerCase()===category.toLowerCase() && product.subcategory.toLowerCase()===subcategory.toLowerCase()
)
}
return product.category.toLowerCase()===category.toLowerCase()
}
)


  return (
    <div>
       <div className="w-full min-h-80  px-2 sm:px-5 md:px-10 lg:px-20 py-10 bg-[#01060D]">
{/* <button className='text-white' onClick={addProducts}>
  Add Product
</button> */}
<div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-5 gap-5 h-full">
{
filterProducts.map((value)=>{
return(
<div key={value._id} className="h-fit w-full relative group  rounded-2xl flex flex-col cursor-pointer overflow-hidden">
{/* Heart icon */}
<div onClick={()=>{
if(processing[value._id]) return
const wishlistItem=wishlist.find((item)=>String(item.productId)===String(value._id))
if(wishlistItem){
removeFromWishlist(wishlistItem._id,value._id)
}else{
addToWishlist(value._id)
}
}} className="absolute top-2 opacity-80 hover:opacity-100  right-2 w-10 h-10 border flex items-center justify-center rounded-full hover:bg-black/5 shadow-[inset_0_0_12px_rgba(255,255,255,0.08)] border-black/5 hover:backdrop-blur-xl z-10 transition-all duration-300 ease-in-out select-none">
<Heart className={wishlist.some((item)=>String(item.productId)===String(value._id))?"fill-red-600 text-red-700":"text-white"} strokeWidth={2}/>
</div>
<div className="h-45 w-full overflow-hidden rounded-t-2xl">
<img src={value.images[0]} alt={value.title} onError={(e)=>{e.currentTarget.src="/placeholder.jpg"}} className='h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 transform-gpu rounded-t-2xl' />
</div>
<div className="bg-[#0D151E]">
<div className="flex flex-col p-3 text-white gap-1">

<p className='text-sm line-clamp-1'>{value.title}</p>
<p className='text-sm font-semibold'>{`Rs ${value.price}`}</p>
<p className='line-clamp-2 text-sm font-medium text-gray-300 flex items-center gap-2'><MapPin size={18}/>{value.location}</p>
</div>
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

export default CategoryProducts

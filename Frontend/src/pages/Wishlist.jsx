import React, { useContext, useEffect, useState } from 'react'
import wishlistContext from '../context/WishlistContext'
import { Link } from 'react-router'
import { Heart, MapPin } from 'lucide-react'
import axios from 'axios'

const Wishlist = () => {
const{wishlist,removeFromWishlist, processing}=useContext(wishlistContext)
const[products,setProducts]=useState([])
const API_URL=import.meta.env.VITE_BAKEND_URL
useEffect(()=>{
const fetchProducts=async()=>{
try{
const productData=await Promise.all(
wishlist.map(async(item)=>{
const res=await axios.get(`${API_URL}/products/product/${item.productId}`)
return res.data.product
})
)
setProducts(productData)
}catch(error){
console.log(error)
}
}
if(wishlist.length>0){
fetchProducts()
}else{
setProducts([])
}
},[wishlist])
  return (
    <div>
       <div className="w-full min-h-80  px-2 sm:px-5 md:px-10 lg:px-20 py-10 bg-[#01060D]">
<div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-5 gap-5 h-full">
{
products.map((product)=>{
return(
<div key={product._id} className="h-fit w-full relative group  rounded-2xl flex flex-col cursor-pointer overflow-hidden">
{/* Heart icon */}
<div onClick={()=>{
if(processing[product._id]) return
const wishlistItem=wishlist.find((item)=>String(item.productId)===String(product._id))
if(wishlistItem){
removeFromWishlist(wishlistItem._id,product._id)
}
}} className="absolute top-2 opacity-80 hover:opacity-100  right-2 w-10 h-10 border flex items-center justify-center rounded-full hover:bg-black/5 shadow-[inset_0_0_12px_rgba(255,255,255,0.08)] border-black/5 hover:backdrop-blur-xl z-10 transition-all duration-300 ease-in-out">
<Heart className={wishlist.some((item)=>String(item.productId)===String(product._id))?"fill-red-600 text-red-700":"text-white"} strokeWidth={2}/>
</div>
<Link to={`/product/${product._id}`}>
<div className="h-45 w-full overflow-hidden rounded-t-2xl">
<img src={product.images[0]} alt={product.title} onError={(e)=>{e.currentTarget.src="/placeholder.jpg"}} className='h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 transform-gpu rounded-t-2xl' />
</div>
<div className="bg-[#0D151E]">
<div className="flex flex-col p-3 text-white gap-1">
<p className='text-sm line-clamp-1'>{product.title}</p>
<p className='text-sm font-semibold'>{`Rs ${product.price}`}</p>
<p className='line-clamp-2 text-sm font-medium text-gray-300 flex items-center gap-2'><MapPin size={18}/>{product.location}</p>
</div>
</div>
</Link>
</div>
)
})
}
</div>

</div>
    </div>
  )
}

export default Wishlist

import ProductSkeleton from '@/components/ProductSkeleton'
import WishlistContext from '@/context/WishlistContext'
import axios from 'axios'
import { Heart,MapPin } from 'lucide-react'
import React, { useState,useEffect, useContext } from 'react'
import { Link } from 'react-router'

const API_URL=import.meta.env.VITE_API_URL

const Products = () => {
const {wishlist,removeFromWishlist,addToWishlist,processing}=useContext(WishlistContext)
const[data,setData]=useState([])
const[loading,setLoading]=useState(true)

const fetchdata=async()=>{
try{
setLoading(true)
const res=await axios.get(`${API_URL}/products`)
setData(res.data)
}catch(error){
console.log(error)
}finally{
setLoading(false)
}
}
useEffect(()=>{
fetchdata()
},[])

const addProducts=async()=>{
const products = [
  {
    title: "iPhone 13",
    description: "Used iPhone 13 in good condition with original charger.",
    price: 55000,
    category: "Electronics",
    subcategory: "Mobiles",
    condition: "Good",
    location: "Butwal",
    images: ["https://images.unsplash.com/photo-1647503380147-e075b24f4cbe?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"],
    sellerName: "Ram Thapa"
  },

  {
    title: "Samsung Galaxy S22",
    description: "Samsung Galaxy S22 with clean display and good battery.",
    price: 42000,
    category: "Electronics",
    subcategory: "Mobiles",
    condition: "Like New",
    location: "Bhairahawa",
    images:[ "https://images.unsplash.com/photo-1610792516820-2bff50c652a2?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"],
    sellerName: "Aashish KC"
  },

  {
    title: "Dell Inspiron 15",
    description: "Dell laptop suitable for college work and programming.",
    price: 45000,
    category: "Electronics",
    subcategory: "Laptops",
    condition: "Good",
    location: "Butwal",
    images: ["https://images.unsplash.com/photo-1567521463850-4939134bcd4a?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"],
    sellerName: "Suman Gurung"
  },

  {
    title: "Lenovo IdeaPad 3",
    description: "Reliable laptop with 8GB RAM and 512GB SSD.",
    price: 52000,
    category: "Electronics",
    subcategory: "Laptops",
    condition: "Good",
    location: "Pokhara",
    images:[ "https://images.unsplash.com/photo-1763162139130-240507e9fad5?q=80&w=1021&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"],
    sellerName: "Bikash Rai"
  },

  {
    title: "Canon EOS 200D",
    description: "DSLR camera with lens, ideal for photography beginners.",
    price: 65000,
    category: "Electronics",
    subcategory: "Cameras",
    condition: "Good",
    location: "Kathmandu",
    images: ["https://images.unsplash.com/photo-1619401952369-c5bdeb8f0185?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"],
    sellerName: "Nabin Shrestha"
  },

  {
    title: "iPad 9th Generation",
    description: "iPad suitable for studying, notes and entertainment.",
    price: 38000,
    category: "Electronics",
    subcategory: "Tablets",
    condition: "Like New",
    location: "Butwal",
    images: ["https://images.unsplash.com/photo-1630331528526-7d04c6eb463f?q=80&w=881&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"],
    sellerName: "Prabin KC"
  },

  {
    title: "Sony WH-1000XM4",
    description: "Wireless noise cancelling headphones with excellent sound.",
    price: 28000,
    category: "Electronics",
    subcategory: "Headphones",
    condition: "Good",
    location: "Kathmandu",
    images:[ "https://images.unsplash.com/photo-1621208587196-0b2a7d2aeb03?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"],
    sellerName: "Rojan Thapa"
  },

  {
    title: "Mountain Bike",
    description: "21-speed mountain bike suitable for city and trail riding.",
    price: 18000,
    category: "Vehicles",
    subcategory: "Bikes",
    condition: "Good",
    location: "Butwal",
    images:[ "https://plus.unsplash.com/premium_photo-1678718713393-2b88cde9605b?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"],
    sellerName: "Sagar Gurung"
  },

  {
    title: "Honda Dio",
    description: "Well-maintained scooter with regular servicing history.",
    price: 145000,
    category: "Vehicles",
    subcategory: "Scooters",
    condition: "Good",
    location: "Bhairahawa",
    images: ["https://images.unsplash.com/photo-1736079696431-41b38ff09e1d?q=80&w=686&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"],
    sellerName: "Roshan KC"
  },

  {
    title: "Toyota Corolla",
    description: "Used family car in good mechanical condition.",
    price: 1850000,
    category: "Vehicles",
    subcategory: "Cars",
    condition: "Good",
    location: "Kathmandu",
    images: ["https://images.unsplash.com/photo-1626072557464-90403d788e8d?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"],
    sellerName: "Anil Sharma"
  },

  {
    title: "Study Table",
    description: "Wooden study table with drawer and storage space.",
    price: 6500,
    category: "Home-living",
    subcategory: "Furniture",
    condition: "Good",
    location: "Butwal",
    images: ["https://plus.unsplash.com/premium_photo-1664193968929-d9d9544296e0?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D","https://plus.unsplash.com/premium_photo-1664193968829-4a732c3390e6?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDF8fHxlbnwwfHx8fHw%3D"],
    sellerName: "Bibek Thapa"
  },

  {
    title: "Office Chair",
    description: "Comfortable ergonomic chair suitable for study or office.",
    price: 8500,
    category: "Home-living",
    subcategory: "Furniture",
    condition: "Like New",
    location: "Pokhara",
    images: ["https://images.unsplash.com/photo-1688578735122-f37256f1b8b0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDN8fHxlbnwwfHx8fHw%3D","https://images.unsplash.com/photo-1688578735352-9a6f2ac3b70a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDF8fHxlbnwwfHx8fHw%3D"],
    sellerName: "Kiran Gurung"
  },

  {
    title: "Single Bed",
    description: "Wooden single bed in clean and usable condition.",
    price: 12000,
    category: "Home-living",
    subcategory: "Furniture",
    condition: "Good",
    location: "Butwal",
    images: ["https://images.pexels.com/photos/35236646/pexels-photo-35236646.jpeg","https://images.pexels.com/photos/35236655/pexels-photo-35236655.jpeg"],
    sellerName: "Dipak Rai"
  },

  {
    title: "Three-Seater Sofa",
    description: "Comfortable fabric sofa with minimal signs of use.",
    price: 22000,
    category: "Home-living",
    subcategory: "Furniture",
    condition: "Good",
    location: "Bhairahawa",
    images: ["https://images.pexels.com/photos/38028282/pexels-photo-38028282.jpeg"],
    sellerName: "Manoj KC"
  },

  {
    title: "Men's Denim Jacket",
    description: "Casual denim jacket suitable for everyday wear.",
    price: 2500,
    category: "Fashion",
    subcategory: "Clothes",
    condition: "Like New",
    location: "Butwal",
    images:[ "https://images.pexels.com/photos/13662420/pexels-photo-13662420.jpeg","https://images.pexels.com/photos/13662505/pexels-photo-13662505.jpeg","https://images.pexels.com/photos/13652610/pexels-photo-13652610.jpeg"],
    sellerName: "Amit Thapa"
  },

  {
    title: "Nike Running Shoes",
    description: "Comfortable running shoes with very little usage.",
    price: 6500,
    category: "Fashion",
    subcategory: "Shoes",
    condition: "Like New",
    location: "Kathmandu",
    images:[ "https://images.pexels.com/photos/13525839/pexels-photo-13525839.jpeg",
"https://images.pexels.com/photos/13525776/pexels-photo-13525776.jpeg",
"https://images.pexels.com/photos/13525579/pexels-photo-13525579.jpeg"],
    sellerName: "Sujan KC"
  },

  {
    title: "Leather Backpack",
    description: "Spacious backpack suitable for college and everyday use.",
    price: 3500,
    category: "Fashion",
    subcategory: "Bags",
    condition: "Good",
    location: "Pokhara",
    images: ["https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"],
    sellerName: "Ritesh Gurung"
  },

  {
    title: "The Alchemist",
    description: "Paperback novel in good readable condition.",
    price: 500,
    category: "Books",
    subcategory: "Novels",
    condition: "Good",
    location: "Butwal",
    images: ["https://images.unsplash.com/photo-1627023813330-c7d58fe34835?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"],
    sellerName: "Nischal Thapa"
  },
 {
    title: "Gaming console",
    description: "A good and handy gaming console.",
    price: 4500,
    category: "Gaming",
    subcategory: "Console",
    condition: "Like New",
    location: "Butwal",
    images: ["https://images.pexels.com/photos/9408470/pexels-photo-9408470.jpeg","https://images.pexels.com/photos/9408467/pexels-photo-9408467.jpeg"],
    sellerName: "Raju Gharti"
  },
];
try{
for(const product of products){
await axios.post(`${API_URL}/products`,product)
}
await fetchdata()
}catch(error){
console.log(error)
}
}

  return (
    <div>
     {
loading?(<ProductSkeleton/>):(
 <div className="w-full min-h-80  px-2 sm:px-5 md:px-10 lg:px-20 py-10 bg-[#01060D]">
{/* <button className='text-white' onClick={addProducts}>
  Add Product
</button> */}
<div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-5 gap-5 h-full">
{
data.map((value)=>{
return(
<div key={value.id} className="h-fit w-full relative group  rounded-2xl flex flex-col cursor-pointer overflow-hidden">
{/* Heart icon */}
<div onClick={()=>{
if(processing[value.id]) return

const wishlistItem=wishlist.find((item)=>String(item.productId)===String(value.id))

if(wishlistItem){
removeFromWishlist(wishlistItem.id,value.id)
}else{
addToWishlist(value.id)
}
}} className="absolute top-2 opacity-80 hover:opacity-100  right-2 w-10 h-10 border flex items-center justify-center rounded-full hover:bg-black/5 shadow-[inset_0_0_12px_rgba(255,255,255,0.08)] border-black/5 hover:backdrop-blur-xl z-10 transition-all duration-300 ease-in-out">
<Heart className={wishlist.some((item)=>String(item.productId)===String(value.id))?"fill-red-600 text-red-700":"text-white"} strokeWidth={2}/>
</div>
<Link to={`/product/${value.id}`}>
<div className="h-45 w-full overflow-hidden rounded-t-2xl">
<img src={value.images?.[0]||"./placeholder.jpg"} alt={value.title} onError={(e)=>{e.currentTarget.src="/placeholder.jpg"}} className='h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 transform-gpu rounded-t-2xl' />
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

})
}
</div>
</div>
)
}
    </div>
  )
}

export default Products

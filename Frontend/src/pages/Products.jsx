import ProductCard from '@/components/ProductCard'
import ProductSkeleton from '@/components/ProductSkeleton'
import axios from 'axios'
import React, { useState,useEffect, useContext } from 'react'

const API_URL=import.meta.env.VITE_BAKEND_URL

const Products = () => {
const[data,setData]=useState([])
const[loading,setLoading]=useState(true)

const fetchdata=async()=>{
try{
setLoading(true)
const res=await axios.get(`${API_URL}/products/getproducts`)
setData(res.data.products)
}catch(error){
console.log(error)
}finally{
setLoading(false)
}
}
useEffect(()=>{
fetchdata()
},[])

  return (
    <div>
     {
loading?(<ProductSkeleton/>):(
 <div className="w-full min-h-80  px-2 sm:px-5 md:px-10 lg:px-20 py-10 bg-[#01060D]">
<div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-5 gap-5 h-full">
{
data.map((value)=>{
return(
<ProductCard key={value._id} product={value}/>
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

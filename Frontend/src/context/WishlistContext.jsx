import axios from 'axios'
import React, { useEffect } from 'react'
import {createContext,useState} from 'react'

const WishlistContext =createContext()

export const WishlistProvider=({children})=>{
const [wishlist,setWishlist]=useState([])
const[processing,setProcessing]=useState({})

const API_URL=import.meta.env.VITE_API_URL
const fetchData=async()=>{
try{
const res=await axios.get(`${API_URL}/wishlist`)
setWishlist(res.data)
}catch(error){
console.log(error)
}
}
useEffect(()=>{
fetchData()
},[])

const addToWishlist=async(productId)=>{

if(processing[productId]) return

setProcessing((prev)=>({...prev,
[productId]:true})
)

const user=JSON.parse(localStorage.getItem("user"))
const temporaryItem={
id:`temp-${Date.now()}`,
userId:user.id,
productId:productId
}

setWishlist((prev)=>[...prev,temporaryItem])
try{
const res=await axios.post(`${API_URL}/wishlist`,{
userId:user.id,
productId:productId
})

//Replace temporary item with actual item
setWishlist((prev)=>
prev.map((item)=>item.id===temporaryItem.id?res.data:item)
)
console.log(res.data)
}catch(error){
console.log(error)
//Backend failed -> remove the temporary item
setWishlist((prev)=>
(prev.filter((item)=>item.id!==temporaryItem.id))
)
}
finally{
//Request finished-allow clicking again
setProcessing((prev)=>{
const copy={...prev}
delete copy[productId]
return copy
})
}
}

const removeFromWishlist=async(wishlistId,productId)=>{

//Ignore another click while the product is processing
if(processing[productId]) return

setProcessing((prev)=>({
...prev,
[productId]:true
}))

//Immediately remove heart fill from UI
setWishlist((prev)=>(
prev.filter((item)=>item.id!=wishlistId)
))

try{
setWishlist((prev=>prev.filter((item)=>item.id!==wishlistId)))
await axios.delete(`${API_URL}/wishlist/${wishlistId}`)
console.log("deleted successfully")
}catch(error){
console.log(error)
//Delete failed get the real data again
fetchData()
}finally {
    // Request finished
    setProcessing((prev) => {
      const copy = { ...prev }
      delete copy[productId]
      return copy
    })
  }
}

return(
<WishlistContext.Provider value={{wishlist,addToWishlist,removeFromWishlist,fetchData,processing}}>
{children}
</WishlistContext.Provider>
)

}

export default WishlistContext

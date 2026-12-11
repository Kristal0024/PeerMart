import axios from 'axios'
import React, { useEffect } from 'react'
import {createContext,useState} from 'react'
import { useNotification } from './NotificationContext'
import { useAuth } from './AuthContext'
import { toast } from 'sonner'

const WishlistContext =createContext()

export const WishlistProvider=({children})=>{
const [wishlist,setWishlist]=useState([])
const[processing,setProcessing]=useState({})
const { showNotification } = useNotification()
const{isLoggedIn}=useAuth()

const API_URL=import.meta.env.VITE_BAKEND_URL
const fetchData=async()=>{
try{
const res=await axios.get(`${API_URL}/api/wishlist/getwishlist`,
{
withCredentials:true
})
setWishlist(res.data.wishlist)
}catch(error){
console.log(error)
}
}
useEffect(()=>{
if(!isLoggedIn){
setWishlist([]) //Reset wishlist when user Logs out
}else{
fetchData()//Fetch Logged in users data
}
},[isLoggedIn])

const addToWishlist=async(productId)=>{
console.log("PRODUCT ID:", productId)
if(processing[productId]) return

setProcessing((prev)=>({...prev,
[productId]:true})
)

const temporaryItem={
id:`temp-${Date.now()}`,
productId:productId
}

//show immediately as added to wishlist 
setWishlist((prev)=>[...prev,temporaryItem])
toast.success("Item added to your wishlist!")
try{
const res=await axios.post(`${API_URL}/api/wishlist/addtowishlist`,{
productId:productId
},{
withCredentials:true
})

//Replace temporary item with actual item
setWishlist((prev)=>
prev.map((item)=>item.id===temporaryItem.id?res.data.wishlist:item)
)
console.log(res.data)
}catch(error){
console.log(error)
//Backend failed -> remove the temporary item
setWishlist((prev)=>
(prev.filter((item)=>item.id!==temporaryItem.id))
)
toast.error("Failed to add item to wishlist.")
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
prev.filter((item)=>item._id!=wishlistId)
))
toast.success("Item removed from your wishlist.")
try{
await axios.delete(`${API_URL}/api/wishlist/removefromwishlist/${wishlistId}`,{
withCredentials:true
})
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

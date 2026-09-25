import React from 'react'
import {createContext,useState} from 'react'

const WishlistContext =createContext()

export const WishlistProvider=({children})=>{
const [wishlist,setWishlist]=useState(()=>{
return JSON.parse(localStorage.getItem("wishlist"))||[]
})

const toggleWishlist=(product)=>{
const exists=wishlist.some((item)=>item.id===product.id)

let updateWishlist

if(exists){
updateWishlist=wishlist.filter((item)=>item.id!==product.id)
setWishlist(updateWishlist)
}else{
updateWishlist=[...wishlist,product]
}
setWishlist(updateWishlist)
localStorage.setItem(
"wishlist",
JSON.stringify(updateWishlist)
)
}

return(
<WishlistContext.Provider value={{wishlist, toggleWishlist}}>
{children}
</WishlistContext.Provider>
)

}

export default WishlistContext

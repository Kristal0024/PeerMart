import axios from 'axios'
import React,{useState,useEffect} from 'react'
import { useNavigate, useParams } from 'react-router'
import { Star,MapPin,Send } from 'lucide-react';
import ProductDetailSkeleton from '../components/ProductDetailSkeleton';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

const API_URL=import.meta.env.VITE_BAKEND_URL

const CommentItem = ({ value, onReply }) => {
  return (
    <div className="mt-4">
      <div className="flex gap-3">
        {value.userId?.avatar ? (
          <img
            src={value.userId.avatar}
            alt={value.userId.name}
            className="h-10 w-10 rounded-full object-cover"
          />
        ) : (
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#263849] font-semibold text-white">
            {value.userId?.name?.charAt(0).toUpperCase() || "U"}
          </div>
        )}

        <div className="min-w-0 flex-1">
          <p className="font-semibold text-white">
            {value.userId?.name || "Unknown user"}
          </p>

          <p className="mt-1 wrap-break-word text-gray-300">
            {value.message}
          </p>

          <div className="mt-2 flex items-center gap-4">
            <p className="text-xs text-gray-500">
              {new Date(value.createdAt).toLocaleDateString()}
            </p>

            <button
              onClick={() => onReply(value._id)}
              className="text-sm text-cyan-400 hover:text-cyan-300"
            >
              Reply
            </button>
          </div>
        </div>
      </div>

      {/* Display replies under this comment */}
      {value.replies?.length > 0 && (
        <div className="ml-5 border-l-2 border-gray-700 pl-4">
          {value.replies.map((reply) => (
            <CommentItem
              key={reply._id}
              value={reply}
              onReply={onReply}
            />
          ))}
        </div>
      )}
    </div>
  );
};
const ProductDetail = () => {
const navigate=useNavigate()
const[product,setProduct]=useState(null)
const[loading,setLoading]=useState(true)
const[activetab,setActivetab]=useState("description")
const[ImageIndex,setImageIndex]=useState(0)
const[comment,setComment]=useState([])
const [message, setMessage] = useState("");
const [replyTo, setReplyTo] = useState(null);
const[api,setApi]=useState()
const {id}=useParams()
const fetchdata=async()=>{
try{
setLoading(true)
const res=await axios.get(`${API_URL}/products/product/${id}`)
setProduct(res.data.product)
console.log(res.data.product)
}catch(error){
console.log(error)
}finally{
setLoading(false)
}
}
useEffect(()=>{
window.scrollTo(0,0)
fetchdata()
fetchComments()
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


const fetchComments=async()=>{
try {
const token=localStorage.getItem("token")
  const res=await axios.get(`${API_URL}/api/comment/getcomment/${id}`,{
headers:{
Authorization:`Bearer ${token}`
}
})
setComment(res.data.comments)
} catch (error) {
  console.log(error.response?.data||error.message)
}
}
const postComment = async () => {
    const token = localStorage.getItem("token");
if(!token){
navigate("/login")
return
}
  if (!message.trim()) return;
  try {

    await axios.post(
      `${API_URL}/api/comment/createcomment`,
      {
        productId: id,
        message: message,
        parentComment: replyTo,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    setMessage("");
    setReplyTo(null);

    await fetchComments();
  } catch (error) {
    console.log(error.response?.data||error.message);
  }
};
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
<li className={activetab=="reviews"?"underline underline-offset-25 transition-all duration-500":""}  onClick={()=>setActivetab("chat")}>Chat</li>
<li className={activetab=="seller"?"underline underline-offset-25 transition-all duration-500":""}  onClick={()=>setActivetab("seller")}>Seller Review</li>
</ul>
</div>
<div className="flex items-center justify-center">
<hr className='w-[95%] border-gray-400' />
</div>
<div className="p-2 sm:p-10 bg-[#081018]">
{activetab == "description" && (
  <div className="">
    <p className="text-sm md:text-base text-gray-300 leading-7">
     {product.description}
    </p>
  </div>
)}
{activetab == "details" && (
  <div className="flex flex-col gap-4 text-gray-300">
<p>{`Category : ${product.category}`}</p>
<p>{`SubCategory : ${product.subcategory}`}</p>
<p>{`Condition : ${product.condition}`}</p>
<p>{`Seller : ${product?.seller?.name}`}</p>
<p>Product Posted :{" "}{
new Date(product.createdAt).toLocaleDateString("en-GB",{
day:"numeric",
month:"short",
year:"numeric"
})
}</p>
  </div>
)}



{activetab === "chat" && (
  <div className="flex flex-col gap-4">
    {comment.length === 0 ? (
      <p className="text-gray-400">
        No comments yet. Be the first to ask a question!
      </p>
    ) : (
      comment.map((value) => (
        <CommentItem
          key={value._id}
          value={value}
          onReply={(commentId) => {
            setReplyTo(commentId);
            setMessage("");
          }}
        />
      ))
    )}

    {replyTo && (
      <div className="flex items-center justify-between text-sm text-gray-400">
        <span>Writing a reply...</span>
        <button
          onClick={() => {
            setReplyTo(null);
            setMessage("");
          }}
        >
          Cancel
        </button>
      </div>
    )}

    <div className="flex items-center gap-2 rounded-xl border border-gray-700 bg-[#0D151E] px-4 focus-within:border-gray-600">
      <input
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder={
          replyTo ? "Write a reply..." : "Ask a question about this product..."
        }
        className="min-w-0 flex-1 bg-transparent py-3 text-white outline-none"
      />

      <button
        onClick={postComment}
        disabled={!message.trim()}
        aria-label="Send comment"
        className="text-cyan-300 disabled:opacity-80 cursor-pointer"
      >
        <Send size={20} />
      </button>
    </div>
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

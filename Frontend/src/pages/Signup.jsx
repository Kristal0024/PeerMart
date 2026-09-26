import React, { useState } from 'react'
import { BsFacebook } from "react-icons/bs";
import { FcGoogle } from "react-icons/fc";
import { FaApple } from "react-icons/fa";
import { Eye,EyeOff } from 'lucide-react';
import {Link, useNavigate} from 'react-router'
import axios from 'axios';

const API_URL="https://6ab772bd9b03155d08088d84.mockapi.io/PeerMart/Users"


const Signup = () => {
const navigate=useNavigate()

const handleSignup=async(data)=>{
try{
const response=await axios.post(API_URL,{
email:data.email,
password:data.password
})
console.log("User created successfully:",response.data)
navigate("/login")
}catch(error){
console.log("Signup error:",error)
}
}
// stores form data
const[formdata,setFormdata]=useState({
email:"",
password:""
})
//Stores validation errors
const[errors,setErrors]=useState({})
//show password
const[showPassword,setShowPassword]=useState(false)

//Track form input changes
const handlechange=(e)=>{
setFormdata({
...formdata,
[e.target.name]:e.target.value
})
}

//checks whether the form is valid
const validate=()=>{
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const newErrors={}
//Name validation
if(!formdata.email.trim()){
newErrors.email="Email is required"
}else if(!emailRegex.test(formdata.email)){
newErrors.email="Enter a valid email"
}
//Password validation
if(!formdata.password){
newErrors.password="Password is required"
}
return newErrors
}

//Handle form submit
const handleSubmit=async(e)=>{
e.preventDefault()
const validationErrors=validate()

//if there are errors
if(Object.keys(validationErrors).length>0){
setErrors(validationErrors)
return
}
setErrors({})
await handleSignup(formdata)
}
//show password strength
const getPasswordStrength=()=>{
const password=formdata.password;
let score=0
if(password.length>=8)score++;
if(/[a-z]/.test(password))score++;
if(/[A-Z]/.test(password))score++;
if(/[0-9]/.test(password))score++;
if(/[A-Za-z0-9]/.test(password))score++;

if(score<=2) return "weak";
if(score<=4) return "medium";
return "strong"
}
const passwordStrength=getPasswordStrength()
  return (
    <div>
{/* main login div */}
      <div className="flex flex-col md:flex-row min-h-screen w-full">
<div className="w-[35%] min-h-screen bg-gray-100 hidden flex-col pt-20 pl-18 gap-5 lg:flex">
<Link to="/"><h1 className='cursor-pointer text-xl font-extrabold flex gap-0.5 bg-linear-to-r from-violet-700  to-blue-900 bg-clip-text text-transparent w-fit'><span className='relative -top-1'>P</span>
<span>E</span>
<span className='relative -top-1'>E</span>
<span>R</span>
<span className='relative -top-1'>M</span>
<span>A</span>
<span className='relative -top-1'>R</span>
<span>T</span>
</h1></Link>
<p className='text-3xl font-bold tracking-wider'>Buy & Sell <br/> Pre-loved items <br/> with peoples nearby.</p>
</div>
<div className="w-full lg:w-[65%] h-full py-8 flex justify-center">
<div className="w-100 h-full flex flex-col gap-2 px-2">
<p className='text-xl font-bold pb-2'>Sign up to continue</p>
<p className='text-sm mb-2 text-gray-500'>To like or purchase an item, or to chat with the seller, please create your account.</p>
<button className='border border-gray-300 w-full items-center flex justify-center h-11 gap-2 rounded-sm  cursor-pointer hover:bg-[#5356EE]/10 transition-all duration-200'> <span><FcGoogle className='' size={22} />
</span> Continue with Google</button>
<button className='border w-full items-center flex justify-center h-11 gap-2 rounded-sm bg-[#1877F1] text-white font-semibold cursor-pointer hover:bg-[#1569D5] transition-all duration-200'><span><BsFacebook className='' size={22} />
</span>Continue with Facebook</button>
<button className='w-full items-center flex justify-center h-11 gap-2 rounded-sm bg-[#000000] text-white font-semibold cursor-pointer hover:bg-[#1F1F1F] transition-all duration-200'><span><FaApple className='' size={22} />
</span> Continue with Apple</button>
<div className="flex items-center gap-3 pt-1">
<hr className='flex-1 border-gray-300' />
<span className='text-gray-500 text-sm'>or</span>
<hr className='flex-1 border-gray-300' />
</div>

<form className='flex flex-col gap-2' action="" onSubmit={handleSubmit} noValidate>
<label className='text-sm font-semibold' htmlFor="email">Email address</label>
<div className="w-full">
<input className='w-full border outline-none h-11 px-4 rounded-sm placeholder:text-sm placeholder:font-semibold ' placeholder='Enter your Email' type="email" name='email' id='email' onChange={handlechange} value={formdata.email} />
<p className='text-xs text-red-600 h-4 mt-1'>{errors.email}</p>
</div>
<label className='text-sm font-semibold' htmlFor="password">Password</label>
<div className="w-full mb-1">
<div className="relative w-full ">
<input className='w-full border outline-none h-11 px-4 pr-12 rounded-sm placeholder:text-sm placeholder:font-semibold' placeholder='Use at least 8 characters' type={showPassword?"text":"password"} name='password' id='password' onChange={handlechange} value={formdata.password} />
<button type='button' onClick={()=>setShowPassword(!showPassword)} className='absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer'><span className='block p-1 rounded-full hover:bg-gray-300 transition-all duration-300 '>{showPassword?<Eye size={19}/>:<EyeOff size={19}/>} </span></button>
</div>
<div className="h-10">
<p className='text-xs text-red-600 h-4 mt-1'>{errors.password}</p>
<p className='h-4 text-xs leading-4'>Password strength:{""}{formdata.password && (
<>
 <span className={` font-semibold leading-4 ${passwordStrength==="weak"?"text-red-600":passwordStrength==="medium"?"text-yellow-400":"text-green-500"}`}>{passwordStrength}</span>
</>
)}</p>
</div>
</div>

<button className='w-full h-11 rounded-sm bg-[#5356EE] text-white font-bold cursor-pointer hover:opacity-80 transition-all duration-300 mb-2'>Sign up</button>

<p className='w-[90%] text-xs mb-2 text-gray-500'>We keep your information safe. We never use your information outside of PeerMart..</p>
<p className='text-sm font-medium'>Already have an account? <Link to="/login"><span className='text-[#5356EE] font-bold cursor-pointer hover:opacity-70 transition-all duration-300'>Log in</span> </Link></p>
</form>
</div>
</div>
</div>
    </div>
  )
}

export default Signup

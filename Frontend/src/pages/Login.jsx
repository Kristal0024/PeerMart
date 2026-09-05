import React, { useState } from 'react'
import { BsFacebook } from "react-icons/bs";
import { FcGoogle } from "react-icons/fc";
import { FaApple } from "react-icons/fa";




const Login = () => {

const[formdata,setFormdata]=useState({
email:"",
password:""
})
const[errors,setErrors]=useState({})
const handlechange=(e)=>{
setFormdata({
...formdata,
[e.target.name]:[e.target.value]
})
}

  return (
    <div>
      <div className="flex flex-col md:flex-row h-screen w-full">
<div className="w-[35%] h-full bg-gray-100 flex flex-col pt-20 pl-18 gap-5">
<h1 className='text-xl font-extrabold flex gap-0.5'><span className='relative -top-1'>P</span>
<span>E</span>
<span className='relative -top-1'>E</span>
<span>R</span>
<span className='relative -top-1'>M</span>
<span>A</span>
<span className='relative -top-1'>R</span>
<span>T</span>
</h1>
<p className='text-3xl font-bold tracking-wider'>Buy & Sell <br/> Pre-loved items <br/> with peoples nearby.</p>
</div>
<div className="w-[65%] h-full py-15 flex justify-center">
<div className="w-[40%] border h-full flex flex-col gap-2 px-2">
<p className='text-xl font-semibold pb-2'>Log in to PeerMart</p>
<button className='border border-gray-300 w-full items-center flex justify-center h-11 gap-2 rounded-sm '> <span><FcGoogle className='' size={22} />
</span> Continue with Google</button>
<button className='border w-full items-center flex justify-center h-11 gap-2 rounded-sm bg-[#1877F1] text-white font-semibold'><span><BsFacebook className='' size={22} />
</span>Continue with Facebook</button>
<button className='border w-full items-center flex justify-center h-11 gap-2 rounded-sm bg-[#000000] text-white font-semibold'><span><FaApple className='' size={22} />
</span> Continue with Apple</button>
<div className="flex items-center gap-3">
<hr className='flex-1 border-gray-300' />
<span className='text-gray-500 text-sm'>or</span>
<hr className='flex-1 border-gray-300' />
</div>
<form className='flex flex-col gap-2' action="">
<label htmlFor="email">Email address</label>
<input className='border outline-none h-11 px-4' placeholder='Enter your Email' type="email" name='email' id='email' onChange={handlechange} value={formdata.email} />
<label htmlFor="password">Password</label>
<input className='border outline-none h-11 px-4' placeholder='Enter your Password' type="password" name='password' id='password' onChange={handlechange} value={formdata.password} />
</form>
</div>
</div>
</div>
    </div>
  )
}

export default Login

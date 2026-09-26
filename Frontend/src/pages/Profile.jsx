import { useAuth } from '@/context/AuthContext'
import React from 'react'
import { useNavigate } from 'react-router'


const Profile = () => {
const navigate=useNavigate()
const {Logout}=useAuth()
const handleLogout=()=>{
Logout()
navigate("/")
}
  return (
    <div>
      <div className="flex w-full min-h-screen items-center justify-center">
<button onClick={handleLogout}>Logout</button>
</div>
    </div>
  )
}

export default Profile

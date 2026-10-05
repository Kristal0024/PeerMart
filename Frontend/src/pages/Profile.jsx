import { useAuth } from '@/context/AuthContext'
import WishlistContext from '@/context/WishlistContext'
import { MapPin } from 'lucide-react'
import React, { useContext } from 'react'
import { useNavigate } from 'react-router'


const Profile = () => {
const navigate=useNavigate()
const {Logout}=useAuth()
const handleLogout=()=>{
Logout()
navigate("/")
}
const user=JSON.parse(localStorage.getItem("user"))

const{wishlist}=useContext(WishlistContext)
  return (
    <div>
<div className="min-h-screen bg-[#040B10] px-4 py-8 sm:px-8 lg:px-20 text-white">

  {/* Profile Header */}
  <div className="rounded-2xl border border-gray-700 bg-[#0D151E] p-6">

    <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">

      <div className="flex items-center gap-5">

        {/* Avatar */}
        <div className="h-24 w-24 shrink-0 rounded-full bg-linear-to-br from-purple-600 to-blue-700 flex items-center justify-center text-3xl font-bold overflow-hidden">
{user.avatar?(
<img className='w-full h-full object-cover ' src={user.avatar} alt={user.name} />
):(
user.name
    ? user.name
        .trim()
        .split(/\s+/)
        .filter(Boolean)
        .map((word) => word[0])
        .slice(0, 2)
        .join("")
        .toUpperCase()
    : "U"
)
}
        </div>

        {/* User info */}
        <div>
          <h1 className="text-2xl font-bold">
            {user.name}
          </h1>

          <div className="mt-2 flex items-center gap-2 text-sm text-gray-400">
            <MapPin size={16} />
            {user.location || "unknown"}
          </div>

          <p className="mt-1 text-xs text-gray-500">
           {` Member since ${user.createdAt}`}
          </p>
        </div>

      </div>

      <button className="rounded-xl border border-gray-600 px-5 py-2.5 text-sm font-medium transition hover:bg-white/5">
        Edit Profile
      </button>

    </div>

  </div>


  {/* Stats */}
  <div className="mt-5 grid grid-cols-3 gap-3">

    <div className="rounded-xl border border-gray-700 bg-[#0D151E] p-5 text-center">
      <p className="text-2xl font-bold">12</p>
      <p className="mt-1 text-sm text-gray-400">
        Active Listings
      </p>
    </div>

    <div className="rounded-xl border border-gray-700 bg-[#0D151E] p-5 text-center">
      <p className="text-2xl font-bold">8</p>
      <p className="mt-1 text-sm text-gray-400">
        Sold
      </p>
    </div>

    <div className="rounded-xl border border-gray-700 bg-[#0D151E] p-5 text-center">
      <p className="text-2xl font-bold">{wishlist.length}</p>
      <p className="mt-1 text-sm text-gray-400">
        Wishlist
      </p>
    </div>

  </div>

</div>
      <div className="flex">
<button onClick={handleLogout}>Logout</button>
</div>
    </div>
  )
}

export default Profile

import React from 'react'

const ProfileSkeleton = () => {
  return (
    <div>
<div className="h-screen bg-[#040B10] px-4 py-8 sm:px-8 lg:px-20">

  {/* Profile Header */}
  <div className="rounded-2xl border border-gray-700 bg-[#0D151E] p-6">

    <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">

      <div className="flex items-center gap-5">

        {/* Avatar */}
        <div className="h-24 w-24 shrink-0 rounded-full bg-gray-700 overflow-hidden animate-pulse">
        </div>

        {/* User info */}
        <div>
          <h1 className="text-2xl font-bold h-8 w-25 sm:w-45 bg-gray-700 rounded animate-pulse">
<p className='invisible'>user name</p>
          </h1>

          <div className="mt-2 flex items-center gap-2 h-4 bg-gray-700 rounded w-30 sm:w-60 animate-pulse">
<p className='invisible'>user location</p>
          </div>

          <p className="mt-1 w-20 sm:w-40 h-4 bg-gray-700 animate-pulse rounded">
<span className='invisible'>date</span>
          </p>
        </div>

      </div>

<div className=" flex flex-col gap-4">
      <button className="rounded-xl cursor-pointer px-5 py-2.5 bg-gray-700 animate-pulse">
<p className='invisible'>Edit Profile</p>
      </button>

<button className="rounded-xl  px-5 py-2.5 bg-gray-700 animate-pulse ">
<p className='invisible'>Log Out</p>
      </button>
</div>

    </div>

  </div>


  {/* Stats */}
  <div className="mt-5 grid grid-cols-3 gap-3">

    <div className="rounded-xl p-5 bg-gray-700 animate-pulse">
      <p className="invisible">0</p>
      <p className="invisible">
 Active Listings
      </p>
    </div>

    <div className="rounded-xl p-5 bg-gray-700 animate-pulse">
      <p className="invisible">0</p>
      <p className="invisible">
Sold
      </p>
    </div>

    <div className="rounded-xl p-5 bg-gray-700 animate-pulse ">
      <p className="invisible">0</p>
      <p className="invisible">
wishlist
      </p>
    </div>

  </div>

</div>
    </div>
  )
}

export default ProfileSkeleton

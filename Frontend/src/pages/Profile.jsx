import { useAuth } from "@/context/AuthContext";
import WishlistContext from "@/context/WishlistContext";
import axios from "axios";
import { MapPin, LogOut,X,CloudUpload ,Camera,ChevronDown } from "lucide-react";
import React, { useContext, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { useNavigate } from "react-router";
const API_URL = import.meta.env.VITE_BAKEND_URL;
import nepalData from "../data/nepal-data.json";
import {useNotification} from '@/context/NotificationContext'

const schema = z.object({
    name: z.string().trim().optional(),
  email: z.string().trim().email("Enter a valid email").optional().or(z.literal("")),
  province: z.string().optional(),
  district: z.string().optional(),
  bio: z.string().optional(),
  image: z.any().optional(),
});

const Profile = () => {
const {
    register,
    handleSubmit,
    setValue,
reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      email: "",
      province: "",
      district: "",
      bio: "",
    },
  });
const{showNotification}=useNotification()
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState({
    activeListing: 0,
    sold: 0,
  });
  const [province, setProvince] = useState("");
  const [district, setDistrict] = useState("");
const[isOpen,setIsOpen]=useState(false)
const[isDistrictOpen,setIsDistrictOpen]=useState(false)
const selectedProvince=nepalData.provinces.find(
(item)=>item.name_en===province
)
const districts=selectedProvince
? selectedProvince.districts:[]
const[imageError,setImageError]=useState("")
const[isSubmitting,setisSubmitting]=useState(false)
const[previewImage,setPreviewImage]=useState(null)
  const inputstyle =
    "w-full px-4 py-3 border border-gray-700 rounded-sm outline-none";
  const [isEditing, setIsEditing] = useState(false);
  const navigate = useNavigate();
  const { Logout, isLoggedIn } = useAuth();
  const handleLogout = () => {
    Logout();
    navigate("/");
  };
  const getUser = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/profile`, {
        withCredentials: true,
      });
      return response.data.user;
    } catch (error) {
      console.log("couldnot load user:", error);
    }
  };

  const { wishlist } = useContext(WishlistContext);

  useEffect(() => {
    if (!isLoggedIn) return;

    const fetchUser = async () => {
      const data = await getUser();

      if (!data) return;

      setUser(data);
    };
    fetchUser();
    getListingStats();
  }, [isLoggedIn]);

  const getListingStats = async () => {
    try {
      const res = await axios.get(`${API_URL}/products/getmylisting`, {
        withCredentials: true,
      });
      setStats(res.data);
    } catch (error) {
      console.log("couldnot load listing stats", error);
    }
  };
  return (
    <div>
      <div className="min-h-screen bg-[#040B10] px-4 py-8 sm:px-8 lg:px-20 text-white relative z-0">
        {/* Profile Header */}
        <div className="rounded-2xl border border-gray-700 bg-[#0D151E] p-6">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-5">
              {/* Avatar */}
              <div className="h-24 w-24 shrink-0 rounded-full bg-linear-to-br from-purple-600 to-blue-700 flex items-center justify-center text-3xl font-bold overflow-hidden">
                {user?.avatar ? (
                  <img
                    className="w-full h-full object-cover "
                    src={user.avatar}
                    alt={user?.name}
                  />
                ) : user?.name ? (
                  user.name
                    .trim()
                    .split(/\s+/)
                    .filter(Boolean)
                    .map((word) => word[0])
                    .slice(0, 2)
                    .join("")
                    .toUpperCase()
                ) : (
                  "U"
                )}
              </div>

              {/* User info */}
              <div>
                <h1 className="text-2xl font-bold">{user?.name}</h1>

                <div className="mt-2 flex items-center gap-2 text-sm text-gray-400">
                  <MapPin size={16} />
                  {user?.location || "location not set"}
                </div>

                <p className="mt-1 text-xs text-gray-500">
                  {` Member since ${new Date(
                    user?.createdAt,
                  ).toLocaleDateString("en-GB", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}`}
                </p>
              </div>
            </div>

            <div className=" flex flex-col gap-4">
              <button
                onClick={() =>{setIsEditing(true)
setPreviewImage(null)}
}
                className="rounded-xl cursor-pointer border border-gray-600 px-5 py-2.5 text-sm font-medium transition hover:bg-white/5"
              >
                Edit Profile
              </button>

              <button
                onClick={handleLogout}
                className="rounded-xl cursor-pointer border border-gray-600 px-5 py-2.5 text-sm font-medium transition hover:bg-white/5 flex gap-2 items-center justify-center text-red-500"
              >
                <span>
                  <LogOut size={18} />
                </span>{" "}
                Log Out
              </button>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-5 grid grid-cols-3 gap-3">
          <div className="rounded-xl border border-gray-700 bg-[#0D151E] p-5 text-center">
            <p className="text-2xl font-bold">{stats.activeListing}</p>
            <p className="mt-1 text-sm text-gray-400">Active Listings</p>
          </div>

          <div className="rounded-xl border border-gray-700 bg-[#0D151E] p-5 text-center">
            <p className="text-2xl font-bold">{stats.sold}</p>
            <p className="mt-1 text-sm text-gray-400">Sold</p>
          </div>

          <div className="rounded-xl border border-gray-700 bg-[#0D151E] p-5 text-center">
            <p className="text-2xl font-bold">{wishlist.length}</p>
            <p className="mt-1 text-sm text-gray-400">Wishlist</p>
          </div>
        </div>
{/* Edit form  */}
        {isEditing && (
          <div className="absolute inset-0 w-full h-screen z-999 bg-black/70 flex items-center justify-center ">
            <div className="bg-[#00050B] w-[50%] text-white rounded shadow-[0px_0px_1px_0px_rgba(255,255,255,0.6)]">
              <div className="flex justify-between w-full border-b border-gray-500 p-4">
                <h1 className="">Edit Profile</h1>
<div onClick={()=>setIsEditing(false)} className="cursor-pointer">
<X/>
</div>
              </div>
              <div className="flex px-10">
                <form className="flex flex-col gap-2 w-full"
onSubmit={handleSubmit(async (data) => {
                const formData = new FormData();

                try {
                  setisSubmitting(true);
                  //text data
 if (data.name?.trim()) {
  formData.append("name", data.name);
}

if (data.email?.trim()) {
  formData.append("email", data.email);
}

if (data.bio?.trim()) {
  formData.append("bio", data.bio);
}

if (data.province && data.district) {
  const location = `${data.province}, ${data.district}, Nepal`;
  formData.append("location", location);
}

if (data.image?.[0]) {
  formData.append("avatar", data.image[0]);
}

                  const response = await axios.patch(
                    `${API_URL}/api/profile/updateuser`,
                    formData,
                    {
                      withCredentials:true
                    },
                  );
                  showNotification("Profile updated successfully");
setPreviewImage(null)
setUser(response.data.user);
reset({
  name: "",
  email: "",
  bio: "",
  province: "",
  district: "",
  image: null,
});

setProvince("");
setDistrict("");
setIsOpen(false);
setIsDistrictOpen(false);
setIsEditing(false)
                } catch (error) {
                  console.log("server error:", error.response?.data);
                  showNotification("Failed to Edit user profile.");
                } finally {
                  setisSubmitting(false);
                }
              })}
>
                  <div className="grid grid-cols-1 md:grid-cols-[250px_1fr] gap-8">
                    <div className=" flex  items-center justify-center">
                      <div className=" flex flex-col items-center justify-center gap-5 border-r border-gray-500 w-full h-[85%]">
{/* profile image holder */}
                        <label htmlFor="profileimage" className="h-24 w-24 rounded-full border border-white/50 flex items-center justify-center bg-gray-400/10 relative cursor-pointer">
<div className="absolute w-9 h-9 bg-black rounded-full flex items-center justify-center right-0 bottom-0 border border-gray-600">
<Camera size={18}/>
</div>
{
previewImage || user?.avatar?(
<div className="w-full h-full">
<img src={previewImage||user?.avatar} alt={user.name} className="w-full h-full object-cover rounded-full" />
</div>
):(
<>
<p className="font-semibold text-lg">{
user?.name ? (
                  user.name
                    .trim()
                    .split(/\s+/)
                    .filter(Boolean)
                    .map((word) => word[0])
                    .slice(0, 2)
                    .join("")
                    .toUpperCase()
                ) : (
                  "U"
                )
}</p>
</>
)
}
</label>
                        <input
                          type="file"
                          accept="image/*"
                          id="profileimage"
                          className="hidden"
{...register("image",{

onChange:(e)=>{
const file=e.target.files[0]
if(file){
setPreviewImage(URL.createObjectURL(file))
}
}})}
                        />
                        <label
                          className="border border-gray-500 cursor-pointer px-5 py-2 rounded-2xl flex items-center gap-2"
                          htmlFor="profileimage"
                        >
                         <CloudUpload size={20} /> change Photo
                        </label>
 {imageError && (
                <p className="text-xs text-red-600">{imageError}</p>
              )}
                      </div>
                    </div>
                    <div className="flex flex-col p-5 gap-2">
                      <label htmlFor="name">Full Name</label>
                      <input
                        className={inputstyle}
                        type="text"
                        placeholder="Enter your Name"
                        id="name"
{...register("name")}
                      />
                      <label htmlFor="email">Email</label>
                      <input
                        className={inputstyle}
                        type="text"
                        placeholder="Enter your Email"
                        id="email"
{...register("email")}
                      />
                      {/* location inputs */}
                      <div className="grid grid-cols-2 gap-4">
                        <div className="flex flex-col relative">
                          <label htmlFor="province">province</label>
<button type="button" onClick={()=>setIsOpen(!isOpen)} className={`w-full px-3 items-center py-3 border border-gray-700 rounded-sm outline-none flex justify-between `}> <span className="line-clamp-1">{province||"Select Province"}</span> <ChevronDown size={17}/></button>
{isOpen && (
<div className="absolute z-50 w-full h-fit left-0 top-full rounded-sm border border-gray-500 bg-[#040B10]  ">
{nepalData.provinces.map((item)=>(
<div onClick={()=>{
setProvince(item.name_en)
setValue("province",item.name_en,{shouldValidate:true})
setDistrict("")
setValue("district","",{shouldValidate:true})
setIsOpen(false)
}} key={item.code} className="w-full px-3 py-1 cursor-pointer hover:bg-[#0D151E]">{item.name_en}</div>
))}
</div>
)}
                        </div>
                        <div className="flex flex-col relative">
                          <label htmlFor="district">district</label>
<button disabled={!province} type="button" onClick={()=>setIsDistrictOpen(!isDistrictOpen)} className={`w-full px-3 items-center py-3 border border-gray-700 rounded-sm outline-none flex justify-between `}> <span className="line-clamp-1">{district||"Select District"}</span> <ChevronDown size={17}/></button>
{isDistrictOpen && (
<div className="absolute z-50 w-full h-50 overflow-y-auto right-0 top-full rounded-sm border border-gray-500 bg-[#040B10]  ">
{districts.map((item)=>(
<div onClick={()=>{
setDistrict(item.name_en)
setValue("district",item.name_en,{shouldValidate:true})
setIsDistrictOpen(false)
}} key={item.code} className="w-full px-3 py-1 cursor-pointer hover:bg-[#0D151E]">{item.name_en}</div>
))}
</div>
)}
                        </div>
                      </div>
                      <label htmlFor="bio">Bio</label>
                      <textarea
                        className={inputstyle}
                        placeholder="Tell us about Yourself"
                        name="bio"
                        id="bio"
{...register("bio")}
                      ></textarea>
<div className="flex w-full justify-center mt-3">
<button type="submit" disabled={isSubmitting} className="border border-gray-500 px-2 py-3 w-[40%] rounded-sm cursor-pointer">{isSubmitting?"saving changes":"Save Changes"}</button>
</div>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;

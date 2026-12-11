import { Check, Plus } from "lucide-react";
import React, { useState, useRef, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import axios from "axios";
import { useAuth } from "@/context/AuthContext";
import { useNotification } from "@/context/NotificationContext";
import { useNavigate } from "react-router";

const API_URL = `${import.meta.env.VITE_BAKEND_URL}`;

const schema = z.object({
  title: z.string().min(1, "Title is required"),
  category: z.string().min(1, "Category is required"),
  subcategory: z.string().min(1, "Subcategory is required"),
  condition: z.string().min(1, "Condition is required"),
  price: z.string().min(1, "Price is required"),
  location: z.string().min(1, "Location is required"),
  description: z.string().min(1, "Description is required"),
});

const Sellitem = () => {
  const navigate = useNavigate();
  const { showNotification } = useNotification();
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      title: "",
      category: "",
      subcategory: "",
      condition: "",
      price: "",
      location: "",
      description: "",
    },
  });

  let slot = [1, 2, 3, 4, 5, 6];
  const [image, setImage] = useState([]);
  const [open, setOpen] = useState(null);
  const [location, setLocation] = useState("");
  const [count, setcount] = useState(0);
  const [category, setCategory] = useState("");
  const [subcategory, setSubcategory] = useState("");
  const [condition, setCondition] = useState("");
  const locationRef = useRef(null);
  const categoryRef = useRef(null);
  const subcategoryRef = useRef(null);
  const conditionRef = useRef(null);
  const [imageError, setImageError] = useState("");
  const [isSubmitting, setisSubmitting] = useState(false);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        categoryRef.current &&
        !categoryRef.current.contains(event.target) &&
        subcategoryRef.current &&
        !subcategoryRef.current.contains(event.target) &&
        locationRef.current &&
        !locationRef.current.contains(event.target) &&
        conditionRef.current &&
        !conditionRef.current.contains(event.target)
      ) {
        setOpen(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const cities = [
    "Kathmandu",
    "Pokhara",
    "Lalitpur",
    "Bharatpur",
    "Biratnagar",
    "Birgunj",
    "Butwal",
    "Dharan",
    "Hetauda",
    "Nepalgunj",
    "Dhangadhi",
    "Janakpur",
    "Itahari",
    "Bhaktapur",
    "Tulsipur",
  ];
  const categories = [
    {
      name: "Electronics",
      subcategories: [
        "Mobile Phones",
        "Laptops",
        "Tablets",
        "Desktop Computers",
        "Monitors",
        "Cameras",
        "Headphones",
        "Speakers",
        "Gaming Consoles",
        "Other Electronics",
      ],
    },
    {
      name: "Fashion",
      subcategories: [
        "Men's Clothing",
        "Women's Clothing",
        "Shoes",
        "Bags",
        "Watches",
        "Accessories",
        "Other Fashion",
      ],
    },
    {
      name: "Furniture",
      subcategories: [
        "Sofa",
        "Bed",
        "Table",
        "Chair",
        "Desk",
        "Wardrobe",
        "Bookshelf",
        "Other Furniture",
      ],
    },
    {
      name: "Vehicles",
      subcategories: [
        "Cars",
        "Motorcycles",
        "Scooters",
        "Bicycles",
        "Vehicle Parts",
        "Accessories",
        "Other Vehicles",
      ],
    },
    {
      name: "Home & Kitchen",
      subcategories: [
        "Kitchen Appliances",
        "Cookware",
        "Home Decor",
        "Lighting",
        "Cleaning Equipment",
        "Other Home & Kitchen",
      ],
    },
    {
      name: "Books & Education",
      subcategories: [
        "Textbooks",
        "Novels",
        "Exam Preparation",
        "Stationery",
        "Educational Materials",
        "Other Books & Education",
      ],
    },
    {
      name: "Sports & Fitness",
      subcategories: [
        "Football",
        "Cricket",
        "Futsal",
        "Gym Equipment",
        "Sportswear",
        "Bicycles",
        "Other Sports & Fitness",
      ],
    },
    {
      name: "Gaming",
      subcategories: [
        "PlayStation",
        "Xbox",
        "Nintendo",
        "Gaming Consoles",
        "Video Games",
        "Gaming Accessories",
        "Other Gaming",
      ],
    },
    {
      name: "Beauty & Personal Care",
      subcategories: [
        "Skincare",
        "Haircare",
        "Makeup",
        "Perfumes",
        "Grooming",
        "Other Beauty & Personal Care",
      ],
    },
    {
      name: "Others",
      subcategories: ["Miscellaneous"],
    },
  ];
  const conditionArray = ["New", "Like New", "Good", "Fair", "Poor"];

  return (
    <div>
      <div className="bg-[#01060D] w-full min-h-screen px-4 sm:px-8 lg:px-12 xl:px-20 pb-20 text-white">
        <div className="flex flex-col w-full items-center justify-center py-10 gap-4">
          <h1 className="text-4xl font-semibold tracking-wide">
            Sell your item
          </h1>
          <p className="tracking-wide">
            Turn unused things into value. Give your items a new home!
          </p>
          <span className="w-10 h-1 bg-blue-800 rounded"></span>
        </div>
        <div className="flex flex-col lg:flex-row h-fit sm:border border-gray-500 rounded gap-5">
          {/* Product photos */}
          <div className="sm:p-6 lg:p-8 xl:p-10 h-fit text-white flex flex-col gap-5 w-full lg:w-1/2">
            <div className="h-fit flex flex-col gap-5">
              <h1>Product Photos</h1>
              <p>
                Add clear photos of your item. you can upload up to 6 images
              </p>
              <div className="flex items-center w-full justify-center">
                <label className="border-2 border-dashed border-white/50 h-35 w-35 flex flex-col items-center justify-center p-2 gap-1 rounded">
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    className="hidden"
                    onChange={(e) => {
                      const files = Array.from(e.target.files);

                      if (files.length > 6) {
                        setImageError("You can upload maximum 6 images.");
                        setImage(files.slice(0, 6));
                        return;
                      }

                      for (const file of files) {
                        if (!file.type.startsWith("image/")) {
                          setImageError("Only image files are allowed.");
                          return;
                        }

                        if (file.size > 5 * 1024 * 1024) {
                          setImageError("Each image must be less than 5MB.");
                          return;
                        }
                      }

                      setImage(files);
                      setImageError("");
                    }}
                  />
                  <span>
                    <Plus />
                  </span>
                  <p>Add photos</p>
                  <p>click to upload</p>
                </label>
              </div>
              {imageError && (
                <p className="text-xs text-red-600">{imageError}</p>
              )}
            </div>
            {/* preview */}
            <div className=" flex flex-col gap-5">
              <h1>Preview</h1>
              <p>Your photos will appear here once you upload them</p>
              <div className="w-full flex items-center justify-center">
                <div className="h-full w-fit">
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    {slot.map((_, index) => {
                      return (
                        <div
                          key={index}
                          className="aspect-square w-full max-w-35 rounded overflow-hidden border-2 border-dashed border-white/50 "
                        >
                          {image[index] ? (
                            <img
                              className="h-full w-full object-cover rounded"
                              src={URL.createObjectURL(image[index])}
                              alt={`preview ${index + 1}`}
                            />
                          ) : (
                            <img
                              className="h-full w-full object-cover rounded opacity-50"
                              src="/placeholder.jpg"
                              alt="placeholder"
                            />
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
              <div className="p-5 rounded-lg flex flex-col border gap-2">
                <h1>A few tips for successful listing</h1>
                <p className="flex items-center gap-2">
                  <span>
                    <Check />
                  </span>{" "}
                  Use clear, well lit photos
                </p>
                <p className="flex items-center gap-2">
                  <span>
                    <Check />
                  </span>{" "}
                  Be honest about the conditon
                </p>
                <p className="flex items-center gap-2">
                  <span>
                    <Check />
                  </span>{" "}
                  Set a fair price
                </p>
                <p className="flex items-center gap-2">
                  <span>
                    <Check />
                  </span>{" "}
                  Add detailed description
                </p>
              </div>
            </div>
          </div>
          {/* product Information */}
          <div className="flex flex-col sm:p-6 lg:p-8 xl:p-10  w-full lg:w-1/2 ">
            <h1 className="mb-4">Product Information</h1>
            {/* form */}
            <form
              className="flex flex-col gap-5"
              onSubmit={handleSubmit(async (data) => {
                if (image.length === 0) {
                  setImageError("Please upload at least one image.");
                  return;
                }
                setImageError("");
                const formData = new FormData();

                try {
                  setisSubmitting(true);
                  showNotification("your product is uploading.");
                  //text data
                  formData.append("title", data.title);
                  formData.append("category", data.category);
                  formData.append("subcategory", data.subcategory);
                  formData.append("condition", data.condition);
                  formData.append("price", data.price);
                  formData.append("location", data.location);
                  formData.append("description", data.description);

                  //image data
                  image.forEach((file) => {
                    formData.append("image", file);
                  });
                  //send data to backend
                  const response = await axios.post(
                    `${API_URL}/products`,
                    formData,
                    {
                      withCredentials:true
                    },
                  );
                  console.log(response.data);
                  showNotification("your product is listed successfully");
                  navigate("/");
                } catch (error) {
                  console.log("server error:", error.response?.data);
                  showNotification("Failed to list your Product.");
                } finally {
                  setisSubmitting(false);
                }
              })}
            >
              <label htmlFor="title">
                Title <span>*</span>
              </label>
              <input
                autoComplete="off"
                className="outline-none p-4 rounded border border-gray-500 w-full"
                type="text"
                placeholder="eg. iphone 13 128GB"
                {...register("title")}
                id="title"
              />
              {errors.title?.message && (
                <p className="text-xs text-red-600 tracking-wide">
                  {errors.title?.message}
                </p>
              )}
              <div className="flex w-full gap-5 flex-wrap">
                <div
                  ref={categoryRef}
                  className="w-1/2 flex flex-col gap-2 flex-1 relative"
                >
                  <label htmlFor="category">
                    Category <span>*</span>
                  </label>
                  <input
                    autoComplete="off"
                    type="text"
                    value={category}
                    placeholder="Select any option"
                    onFocus={() => setOpen("category")}
                    onChange={(e) => {
                      setCategory(e.target.value);
                      setValue("category", e.target.value);
                      setOpen("category");
                    }}
                    className="h-12 w-full px-4 rounded border border-gray-500 bg-[#01060D] text-white outline-none"
                    id="category"
                  />
                  {errors.category?.message && (
                    <p className="text-xs text-red-600 tracking-wide">
                      {errors.category?.message}
                    </p>
                  )}

                  {/* Dropdown */}
                  {open === "category" && (
                    <div className="absolute top-full left-0 mt-2 w-full max-h-48 overflow-y-auto rounded border border-gray-500 bg-[#01060D] z-50">
                      {categories
                        .filter((item) =>
                          item.name
                            .toLowerCase()
                            .includes(category.toLowerCase()),
                        )
                        .map((item) => (
                          <button
                            type="button"
                            key={item.name}
                            onClick={() => {
                              setCategory(item.name);
                              setValue("category", item.name);
                              setSubcategory("");
                              setValue("subcategory", "");
                              setOpen(null);
                            }}
                            className="w-full text-left px-4 py-3 text-white hover:bg-white/10 transition"
                          >
                            {item.name}
                          </button>
                        ))}
                    </div>
                  )}
                </div>
                <div
                  ref={subcategoryRef}
                  className="w-1/2 flex flex-col gap-2 flex-1 relative"
                >
                  <label htmlFor="subcategory">
                    Subcategory <span>*</span>
                  </label>
                  <input
                    autoComplete="off"
                    type="text"
                    value={subcategory}
                    placeholder="Select any option"
                    onFocus={() => setOpen("subcategory")}
                    onChange={(e) => {
                      setSubcategory(e.target.value);
                      setValue("subcategory", e.target.value);
                      setOpen("subcategory");
                    }}
                    className="h-12 w-full px-4 rounded border border-gray-500 bg-[#01060D] text-white outline-none"
                    id="subcategory"
                  />
                  {errors.subcategory?.message && (
                    <p className="text-xs text-red-600 tracking-wide">
                      {errors.subcategory?.message}
                    </p>
                  )}
                  {/* Dropdown */}
                  {open === "subcategory" && (
                    <div className="absolute top-full left-0 mt-2 w-full max-h-48 overflow-y-auto rounded border border-gray-500 bg-[#01060D] z-50">
                      {categories
                        .find((item) => item.name === category)
                        ?.subcategories.filter((sub) =>
                          sub.toLowerCase().includes(subcategory.toLowerCase()),
                        )
                        .map((sub) => (
                          <button
                            type="button"
                            key={sub}
                            onClick={() => {
                              setSubcategory(sub);
                              setValue("subcategory", sub);
                              setOpen(null);
                            }}
                            className="w-full text-left px-4 py-3 text-white hover:bg-white/10 transition"
                          >
                            {sub}
                          </button>
                        ))}
                    </div>
                  )}
                </div>
              </div>
              <div className="flex w-full gap-5 flex-wrap">
                <div
                  ref={conditionRef}
                  className="w-1/2 flex flex-col gap-2 flex-1 relative"
                >
                  <label htmlFor="condition">
                    Condition <span>*</span>
                  </label>
                  <input
                    autoComplete="off"
                    className="w-full outline-none border border-gray-500 p-4 rounded "
                    placeholder="Select an option"
                    type="text"
                    onFocus={() => setOpen("condition")}
                    value={condition}
                    onChange={(e) => {
                      setCondition(e.target.value);
                      setValue("condition", e.target.value);
                      setOpen("condition");
                    }}
                    id="condition"
                  />
                  {errors.condition?.message && (
                    <p className="text-xs text-red-600 tracking-wide">
                      {errors.condition?.message}
                    </p>
                  )}

                  {/* condition dropdown */}
                  {open === "condition" && (
                    <div className="absolute top-full left-0 mt-2 w-full max-h-48 overflow-y-auto rounded border border-gray-500 bg-[#01060D] z-50">
                      {conditionArray
                        .filter((con) =>
                          con.toLowerCase().includes(condition.toLowerCase()),
                        )
                        .map((con) => (
                          <button
                            key={con}
                            className="w-full text-left px-4 py-3 text-white hover:bg-white/10 transition"
                            onClick={() => {
                              setCondition(con);
                              setValue("condition", con);
                              setOpen(null);
                            }}
                            type="button"
                          >
                            {con}
                          </button>
                        ))}
                    </div>
                  )}
                </div>
                <div className="w-1/2 flex flex-col gap-2 flex-1">
                  <label htmlFor="price">
                    Price (NRs) <span>*</span>
                  </label>
                  <input
                    autoComplete="off"
                    className="outline-none p-4 rounded border border-gray-500"
                    type="text"
                    placeholder="eg. 45000"
                    {...register("price")}
                    id="price"
                  />
                  {errors.price?.message && (
                    <p className="text-xs text-red-600 tracking-wide">
                      {errors.price?.message}
                    </p>
                  )}
                </div>
              </div>
              <div className=" flex flex-col gap-2">
                <label htmlFor="description">
                  Description <span>*</span>
                </label>
                <textarea
                  maxLength={1000}
                  {...register("description", {
                    onChange: (e) => setcount(e.target.value.length),
                  })}
                  className="outline-none border border-gray-500 rounded p-5 h-40"
                  name="description"
                  id="description"
                  placeholder="Tell buyers about your item"
                ></textarea>
                {errors.description?.message && (
                  <p className="text-xs text-red-600 tracking-wide">
                    {errors.description?.message}
                  </p>
                )}
                <div className="w-full flex items-center justify-end text-gray-500">
                  <p>{count}/1000</p>
                </div>
              </div>
              <div ref={locationRef} className="flex flex-col gap-2 relative">
                <label htmlFor="location">
                  Location <span>*</span>
                </label>

                {/* Input */}
                <input
                  autoComplete="off"
                  type="text"
                  value={location}
                  placeholder="Select your Location"
                  onFocus={() => setOpen("location")}
                  onChange={(e) => {
                    setLocation(e.target.value);
                    setValue("location", e.target.value);
                    setOpen("location");
                  }}
                  className="h-12 w-full px-4 rounded border border-gray-500 bg-[#01060D] text-white outline-none"
                  id="location"
                />
                {errors.location?.message && (
                  <p className="text-xs text-red-600 tracking-wide">
                    {errors.location?.message}.
                  </p>
                )}
                {/* Dropdown */}
                {open === "location" && (
                  <div className="absolute top-full left-0 mt-2 w-full max-h-48 overflow-y-auto rounded border border-gray-500 bg-[#01060D] z-50">
                    {cities
                      .filter((city) =>
                        city.toLowerCase().includes(location.toLowerCase()),
                      )
                      .map((city) => (
                        <button
                          type="button"
                          key={city}
                          onClick={() => {
                            setLocation(city);
                            setValue("location", city);
                            setOpen(null);
                          }}
                          className="w-full text-left px-4 py-3 text-white hover:bg-white/10 transition"
                        >
                          {city}
                        </button>
                      ))}
                  </div>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full p-4 border rounded cursor-pointer"
              >
                {isSubmitting ? "Uploading..." : "List item"}
              </button>
            </form>
            <div className="mt-5">
              <p>
                Make sure your item is in good condition and the information is
                accurate.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sellitem;

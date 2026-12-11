import React, { useState, useEffect, useContext } from "react";
import axios from "axios";
import {
  Smartphone,
  Laptop,
  Shirt,
  Armchair,
  Gamepad2,
  BookOpen,
  MoveRight,
  Tractor,
  Volleyball,
} from "lucide-react";
import { Link } from "react-router";
import Bg from "@/components/Bg";
import ProductCard from "@/components/ProductCard";

const API_URL = import.meta.env.VITE_BAKEND_URL;

const Home = () => {
  const categories = [
    {
      link: "Mobiles",
      to: "/electronics/mobiles",
      icon: <Smartphone size={30} strokeWidth={1.5} />,
    },
    {
      link: "Laptops",
      to: "/electronics/laptops",
      icon: <Laptop size={30} strokeWidth={1.5} />,
    },
    {
      link: "Fashion",
      to: "/fashion",
      icon: <Shirt size={30} strokeWidth={1.5} />,
    },
    {
      link: "Home & living",
      to: "/home-living",
      icon: <Armchair size={30} strokeWidth={1.5} />,
    },
    {
      link: "Gaming",
      to: "/gaming",
      icon: <Gamepad2 size={30} strokeWidth={1.5} />,
    },
    {
      link: "Books",
      to: "/books",
      icon: <BookOpen size={30} strokeWidth={1.5} />,
    },
    {
      link: "Sports & Outdoors",
      to: "/sports-outdoor",
      icon: <Volleyball size={30} strokeWidth={1.5} />,
    },
    {
      link: "Vehicles",
      to: "/vehicles",
      icon: <Tractor size={30} strokeWidth={1.5} />,
    },
  ];

  //stores fetched data
  const [data, setData] = useState([]);
  //stores errors
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${API_URL}/products/getproducts`);
      setData(res.data.products);
    } catch (error) {
      console.log(error);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchData();
  }, []);

  if (error) {
    return (
      <div className="w-full h-screen flex items-center justify-center">
        Something went wrong...
      </div>
    );
  }

  return (
    <div>
      <div>
        <Bg />
        <div className="flex flex-col bg-[#00050B] px-2 sm:px-5 md:px-10 lg:px-20 py-10 border-t border-gray-700">
          {/* category */}
          <div className="flex flex-col gap-5">
            <div className="flex justify-between text-white">
              <h1 className="text-xl font-semibold tracking-wide">
                Shop by Category
              </h1>
              <Link to="/products">
                <p className="flex gap-2 text-sm items-center cursor-pointer text-purple-400">
                  View all{" "}
                  <span>
                    <MoveRight width={18} />
                  </span>
                </p>
              </Link>
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-5">
              {categories.map((value, index) => {
                return (
                  <Link
                    className="flex items-center justify-center"
                    key={index}
                    to={`/products${value.to}`}
                  >
                    <div className="w-22 h-20 sm:w-35 sm:h-25
  border border-neutral-400/20
  backdrop-blur-[1px]
  flex flex-col hover:bg-neutral-600/2 text-neutral-200 items-center justify-center
 rounded-2xl gap-2
  transition-all duration-300 cursor-pointer">
                      <span className="text-purple-400 ">{value.icon}</span>
                      <p className="text-xs sm:text-sm text-center px-1 line-clamp-1">
                        {value.link}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>

            {loading ? (
              <>
                {/* Featured Products skeleton */}
                <div className="py-5 min-h-64">
                  <div className="mb-5">
                    <h1 className="text-xl font-semibold tracking-wide text-white">
                      Featured Products
                    </h1>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-5">
                    {[1, 2, 3, 4, 5, 6].map((_, index) => {
                      return (
                        <div
                          key={index}
                          className="h-fit w-full relative group  rounded-xl flex flex-col cursor-pointer overflow-hidden"
                        >
                          {/* Heart icon */}
                          <div className="absolute top-2 opacity-80 hover:opacity-100  right-2 w-10 h-10 border flex items-center justify-center rounded-full shadow-[inset_0_0_12px_rgba(255,255,255,0.08)] border-black/5 z-10 "></div>

                          {/* card content skeleton */}
                          <div className="h-35 w-full overflow-hidden rounded-t-lg bg-gray-700 animate-pulse"></div>
                          <div className="bg-[#0D151E]">
                            <div className="flex flex-col p-3 gap-1">
                              <p className="w-15 h-4 bg-gray-700 animate-pulse"></p>
                              <p className="w-10 h-4 bg-gray-700 animate-pulse"></p>
                              <p className="w-12 h-4 bg-gray-700 animate-pulse"></p>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </>
            ) : (
              <>
                {/* Featured Products */}
                <div className="py-5 min-h-64">
                  <div className="mb-5">
                    <h1 className="text-xl font-semibold tracking-wide text-white">
                      Featured Products
                    </h1>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-5">
                    {data.slice(0, 6).map((value) => {
                      return <ProductCard key={value._id} product={value} />;
                    })}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;

import React, { useState, useRef, useEffect } from "react";
import {
  TextAlignJustify,
  Bell,
  UserRound,
  Search,
  X,
  House,
  Store,
  LayoutGrid,
  LogIn,
  UserRoundPlus,
  Heart,
  Plus,
} from "lucide-react";
import { Tooltip } from "react-tooltip";
import { Link, NavLink } from "react-router";
import { useAuth } from "@/context/AuthContext";
import { useNotification } from "@/context/NotificationContext";

const Header = () => {
  const { notification, setNotification, markAsRead, hasNewNotification } =
    useNotification();
  const { isLoggedIn, user,loading } = useAuth();
  const [menuopen, setMenuopen] = useState(false);
  const [notificationopen, setNotificationopen] = useState(false);
  const notificationRef = useRef(null);
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        notificationRef.current &&
        !notificationRef.current.contains(event.target)
      ) {
        setNotificationopen(null);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);
  const navlinks = [
    {
      link: "Home",
      to: "/",
      icon: <House />,
    },
    {
      link: "Products",
      to: "/products",
      icon: <Store />,
    },
    {
      link: "Categories",
      to: "/categories",
      icon: <LayoutGrid />,
    },
    {
      link: "Log in",
      to: "/login",
      icon: <LogIn />,
    },
    {
      link: "signup",
      to: "/signup",
      icon: <UserRoundPlus />,
    },
  ];
  return (
    <div>
      <div className="w-full flex flex-col md:flex-row md:items-center px-2 py-4 sm:p-4 lg:px-20 relative shadow-[0_1px_10px_rgba(168,85,247,0.3)] bg-[#0A0E19] z-12 border-b border-gray-600">
        <div className="flex flex-wrap lg:flex-nowrap text-white justify-between w-full">
          {/* Logo */}
          <div className="flex items-center order-1">
            <Link to="/">
              <h2 className="text-xl font-medium cursor-pointer">PeerMart</h2>
            </Link>
          </div>
          {/* Search */}
          <div className="w-full md:flex-1 flex justify-center items-center order-3 md:order-2 mt-3 md:mt-0 px-5">
            <div
              className="w-full max-w-125
    h-12
    flex items-center gap-2 p-2
    rounded-full bg-transparent border border-gray-400"
            >
              <input
spellCheck={false}
autoComplete="off"
                className="leading-none h-full outline-none px-2 sm:px-4 bg-transparent text-gray-300 flex-1 placeholder:text-gray-400 pb-1 text-sm tracking-wide placeholder:text-sm"
                type="text"
                placeholder="Search for products, brands, or sellers"
                name="search"
              />
              <div className="bg-gray-500 w-px h-6"></div>
              <button className="flex items-center justify-center px-0 sm:px-2 cursor-pointer">
                <Search className="text-white" strokeWidth={1.5} />
              </button>
            </div>
          </div>
          {/* icons */}
          <div className="flex gap-1 md:gap-3 items-center order-2 md:order-3 justify-center lg:gap-3">
{loading?(
<div className="text-gray-600 text-sm">...</div>
): !isLoggedIn ? (
              <>
                <Link to="/login">
                  <button className="hidden text-base lg:block cursor-pointer border-b border-transparent hover:border-white transition-all duration-500">
                    Log in
                  </button>
                </Link>
                <Link to="/signup">
                  <button className="hidden text-base lg:block cursor-pointer border-b border-transparent hover:border-white transition-all duration-500">
                    Sign up
                  </button>
                </Link>
              </>
            ) : (
              <>
                <Link to="/sellitem">
                  <button className="hidden text-base lg:block cursor-pointer border-b border-transparent hover:border-white transition-all duration-500">
                    <p className="flex items-center">
                      Sell item{" "}
                      <span>
                        <Plus width={18} />
                      </span>
                    </p>
                  </button>
                </Link>
              </>
            )}
            <Link to="/wishlist" className="inline-flex">
              <span
                data-tooltip-id="Heart-tooltip"
                data-tooltip-content="WishList"
                className="cursor-pointer border border-transparent hover:border-white/5 hover:shadow-[inset_0_0_12px_rgba(255,255,255,0.08)] hover:bg-white/5 hover:backdrop-blur-xl p-2 rounded-full transition-all duration-500"
              >
                <Heart strokeWidth={1.5} />
              </span>
            </Link>
            <Tooltip
              id="Heart-tooltip"
              place="bottom"
              positionStrategy="fixed"
            />
            <span
              data-tooltip-id="notification-tooltip"
              data-tooltip-content="notifications"
              className="cursor-pointer border border-transparent hover:border-white/5 hover:shadow-[inset_0_0_12px_rgba(255,255,255,0.08)] hover:bg-white/5 hover:backdrop-blur-xl p-2 rounded-full transition-all duration-500 relative"
              onClick={() => {
                setNotificationopen(true);
markAsRead();
              }}
            >
              <Bell strokeWidth={1.5} />
              {hasNewNotification && (
                <div className="bottom-2 right-2 h-2 w-2 absolute rounded-full bg-red-600 "></div>
              )}
            </span>
            <Tooltip
              id="notification-tooltip"
              place="bottom"
              positionStrategy="fixed"
            />
            <Link
              to="/profile"
              data-tooltip-id="profile-tooltip"
              data-tooltip-content={user?.name || "Profile"}
              className="cursor-pointer border border-transparent hover:border-white/5 hover:shadow-[inset_0_0_12px_rgba(255,255,255,0.08)] hover:bg-white/5 hover:backdrop-blur-xl p-2 rounded-full transition-all duration-500"
            >
              <UserRound strokeWidth={1.5} />
            </Link>
            <Tooltip
              id="profile-tooltip"
              place="bottom"
              positionStrategy="fixed"
            />
            <div className="lg:hidden cursor-pointer flex items-center">
              <button
                onClick={() => setMenuopen(true)}
                className="cursor-pointer rounded-full"
              >
                <TextAlignJustify strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </div>
      </div>
      {notificationopen && (
        <div
          ref={notificationRef}
          className="fixed right-0 top-0 z-50  w-full md:w-100 min-h-screen bg-[#01060D] shadow-[-4px_0px_10px_rgba(0,0,0,0.4)]"
        >
          <div className="border-b border-gray-600 text-white flex items-center justify-between p-4">
            <h1 className=" text-lg font-semibold">Notifications</h1>
            <span className="cursor-pointer">
              <X onClick={() => setNotificationopen(false)} />
            </span>
          </div>
          <div className="">
            {notification.map((value) => (
              <div
                key={value.id}
                className="text-gray-400 md:text-sm lg:text-base p-3 border border-gray-800"
              >
                <p>{value.message}</p>
              </div>
            ))}
          </div>
        </div>
      )}
      {menuopen && (
        <div className="fixed inset-0 z-49 lg:hidden">
          <div className="absolute inset-0 bg-black/50 z-0"></div>
          <div className="absolute top-0 right-0 h-screen w-80  max-w-[85%] z-50 bg-[#00060D]/90 p-6">
            <div className="flex justify-end">
              <X
                onClick={() => setMenuopen(false)}
                className="text-white/90 cursor-pointer"
              />
            </div>
            <nav className="flex text-white flex-col gap-6 mt-10 items-center">
              {navlinks.map((value, index) => {
                return (
                  <NavLink
                    key={index}
                    onClick={() => setMenuopen(false)}
                    to={value.to}
                  >
                    {({ isActive }) => (
                      <span className="flex gap-2 cursor-pointer">
                        {value.icon}
                        {value.link}
                      </span>
                    )}
                  </NavLink>
                );
              })}
            </nav>
          </div>
        </div>
      )}
    </div>
  );
};

export default Header;

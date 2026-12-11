import React, { useState } from "react";
import { BsFacebook } from "react-icons/bs";
import { FcGoogle } from "react-icons/fc";
import { FaApple } from "react-icons/fa";
import { Eye, EyeOff } from "lucide-react";
import { Link, useNavigate } from "react-router";
import axios from "axios";
import { useAuth } from "@/context/AuthContext";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const API_URL = `${import.meta.env.VITE_BAKEND_URL}`;

const loginSchema = z.object({
  email: z
    .string()
    .min(1, { message: "Email is required" })
    .email({ message: "Enter a valid email" }),
  password: z.string().min(1, { message: "Password is required" }),
});

const Login = () => {
  const navigate = useNavigate();
  const { Login } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
const[loginerror,setLoginError]=useState("")

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const handleLogin = async (data) => {
    try {
      const response = await axios.post(`${API_URL}/api/auth/login`, {
        email: data.email,
        password: data.password,
      },{
withCredentials:true,
});
      const { user } = response.data;
      Login(user);
      navigate("/");
    } catch (error) {
setLoginError(error.response?.data?.message)
    }
  };

  const onSubmit = async (data) => {
    await handleLogin(data);
  };

  return (
    <div>
      {/* main login div */}
      <div className="flex flex-col md:flex-row min-h-screen w-full">
        <div className="w-[35%] min-h-screen bg-gray-100 hidden lg:flex flex-col pt-20 pl-18 gap-5">
          <Link to="/">
            <h1 className="cursor-pointer text-xl font-extrabold flex gap-0.5 bg-linear-to-r from-violet-700 to-blue-900 bg-clip-text text-transparent w-fit">
              <span className="relative -top-1">P</span>
              <span>E</span>
              <span className="relative -top-1">E</span>
              <span>R</span>
              <span className="relative -top-1">M</span>
              <span>A</span>
              <span className="relative -top-1">R</span>
              <span>T</span>
            </h1>
          </Link>
          <p className="text-3xl font-bold tracking-wider">
            Buy & Sell <br /> Pre-loved items <br /> with peoples nearby.
          </p>
        </div>
        <div className="w-full lg:w-[65%] min-h-screen py-15 flex justify-center">
          <div className="w-100 h-full flex flex-col gap-2 px-2">
            <p className="text-xl font-semibold pb-2">Log in to PeerMart</p>
            <button className="border border-gray-300 w-full items-center flex justify-center h-11 gap-2 rounded-sm cursor-pointer hover:bg-[#5356EE]/10 transition-all duration-200">
              <span>
                <FcGoogle size={22} />
              </span>{" "}
              Continue with Google
            </button>
            <button className="border w-full items-center flex justify-center h-11 gap-2 rounded-sm bg-[#1877F1] text-white font-semibold cursor-pointer hover:bg-[#1569D5] transition-all duration-200">
              <span>
                <BsFacebook size={22} />
              </span>{" "}
              Continue with Facebook
            </button>
            <button className="w-full items-center flex justify-center h-11 gap-2 rounded-sm bg-[#000000] text-white font-semibold cursor-pointer hover:bg-[#1F1F1F] transition-all duration-200">
              <span>
                <FaApple size={22} />
              </span>{" "}
              Continue with Apple
            </button>
            <div className="flex items-center gap-3 py-2">
              <hr className="flex-1 border-gray-300" />
              <span className="text-gray-500 text-sm">or</span>
              <hr className="flex-1 border-gray-300" />
            </div>
            <form
              className="flex flex-col gap-2"
              onSubmit={handleSubmit(onSubmit)}
              noValidate
            >
              <label className="text-sm font-semibold" htmlFor="email">
                Email address
              </label>
              <div className="w-full mb-4">
                <input
                  className="w-full border outline-none h-11 px-4 rounded-sm placeholder:text-sm"
                  placeholder="Enter your Email"
                  type="email"
                  id="email"
                  {...register("email")}
                />
                {errors.email && (
                  <p className="text-xs text-red-600 mt-1">
                    {errors.email.message}
                  </p>
                )}
              </div>
              <label className="text-sm font-semibold" htmlFor="password">
                Password
              </label>
              <div className="w-full mb-1">
                <div className="relative w-full">
                  <input
                    className="w-full border outline-none h-11 px-4 pr-12 rounded-sm placeholder:text-sm"
                    placeholder="Enter your Password"
                    type={showPassword ? "text" : "password"}
                    id="password"
                    {...register("password")}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer"
                  >
                    <span className="block p-1 rounded-full hover:bg-gray-300 transition-all duration-300">
                      {showPassword ? <Eye size={19} /> : <EyeOff size={19} />}
                    </span>
                  </button>
                </div>
                {errors.password && (
                  <p className="text-xs text-red-600 mt-1">
                    {errors.password.message}
                  </p>
                )}
              </div>
              <p className="text-end text-sm font-bold text-[#5356EE] hover:opacity-80 transition-all duration-300 cursor-pointer mb-3">
                Forgot password ?
              </p>
{
loginerror && (
<p className="text-sm font-medium text-red-600 mt-1">{loginerror.message}</p>
)
}
              <button
                type="submit"
                className="w-full h-11 rounded-sm bg-[#5356EE] text-white font-bold cursor-pointer hover:opacity-80 transition-all duration-300 mb-2"
              >
                Log in
              </button>
              <p className="text-sm font-medium">
                Don't have an account?{" "}
                <Link to="/signup">
                  <span className="text-[#5356EE] font-bold cursor-pointer hover:opacity-70 transition-all duration-300">
                    Sign up
                  </span>
                </Link>{" "}
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;

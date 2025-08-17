
"use client";
import { FaArrowLeft } from "react-icons/fa6";
import { useState } from "react";
import Link from "next/link";
import { FcGoogle } from "react-icons/fc";
import { FaApple } from "react-icons/fa";

export default function SignInPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log({ email, password });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#FEF2DE] px-4 sm:px-6 lg:px-8">
      <div className="bg-white shadow-xl rounded-2xl w-full max-w-6xl flex flex-col md:flex-row overflow-hidden">
        
        
        <div className="hidden md:flex w-1/2">
          <img
            src="/signin.jpg"
            alt="Sign In"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="w-full md:w-1/2 p-6 sm:p-6 lg:p-8 relative flex flex-col justify-center">
          <Link href={"/"} className="mb-4 self-end">
            <button className="flex items-center gap-1 text-xs sm:text-sm bg-black/5 text-gray-600 hover:bg-black/10 transition duration-200 cursor-pointer py-2 px-3 rounded-full">
              <FaArrowLeft className="inline-block" />
              Back to Home
            </button>
          </Link>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold dm-serif-font">
            Welcome to Smart Seating,
          </h2>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4 dm-serif-font">
            Sign In to Continue
          </h2>

          <p className="mb-6 text-sm text-gray-500 font-sans">
            Don't have an account?{" "}
            <Link href="/signup" className="text-[#845331] hover:underline">
              Create an account
            </Link>
          </p>

          <form onSubmit={handleSubmit} className="space-y-5 font-sans">

            <div>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border-2 border-gray-200 rounded-lg px-4 py-2 text-sm sm:text-base transition duration-200 focus:outline-none focus:ring-4 focus:ring-[#FEF2DE]"
                placeholder="Email"
                required
              />
            </div>

            
            <div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border-2 border-gray-200 rounded-lg px-4 py-2 text-sm sm:text-base transition duration-200 focus:outline-none focus:ring-4 focus:ring-[#FEF2DE]"
                placeholder="Password"
                required
              />
              <div className="text-right mt-2">
                <Link
                  href="/forgot-password"
                  className="text-xs sm:text-sm text-blue-600 hover:underline"
                >
                  Forgot Password?
                </Link>
              </div>
            </div>

          
            <button
              type="submit"
              className="w-full bg-[#845331] text-white cursor-pointer py-2 rounded-lg hover:bg-amber-950/80 transition text-sm sm:text-base"
            >
              Sign In
            </button>

            
            <div className="flex items-center justify-center gap-2">
              <div className="border-b-2 w-16 sm:w-24 border-gray-300"></div>
              <p className="text-xs sm:text-sm text-gray-500">
                or sign in with
              </p>
              <div className="border-b-2 w-16 sm:w-24 border-gray-300"></div>
            </div>

            
            <div className="flex flex-col sm:flex-row justify-between gap-3 sm:gap-4 mt-4">
              <button
                type="button"
                className="w-full border-2 border-gray-200 cursor-pointer flex items-center justify-center gap-2 py-2 rounded-lg hover:bg-gray-100 transition text-sm sm:text-base"
              >
                <span className="text-xl">
                  <FcGoogle />
                </span>
                Google
              </button>
              <button
                type="button"
                className="w-full border-2 border-gray-200 cursor-pointer flex items-center justify-center gap-2 py-2 rounded-lg hover:bg-gray-100 transition text-sm sm:text-base"
              >
                <span className="text-xl">
                  <FaApple />
                </span>
                Apple
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

import React from "react";
import { FiLogIn } from "react-icons/fi";
import { Link } from 'react-router-dom';

const AuthLayout = ({ children }) => {
  return (
    <div className="flex min-h-screen  bg-neutral">
      {/* Left Side */}
      <div className="w-1/2 bg-neutral text-neutral-content flex flex-col justify-center items-center px-12">
        <h1 className="text-4xl font-bold mb-4">Code Smarter. Learn Faster.<br /> With <span className="text-green-600">CodingRoom</span>.</h1>
        <p className="text-lg w-[70%] opacity-80 mb-6">
          Empower your development journey with real-time collaboration, smart feedback, and hands-on practice—all in one platform.
        </p>
        <div className="bg-black/30 p-6 rounded-xl shadow-lg max-w-lg">
          <p className="text-sm">
            CodingRoom is an interactive coding platform designed to help learners and developers sharpen their skills through real-time code execution, structured challenges, and collaborative features. Whether you're a beginner or a pro, CodingRoom offers a seamless environment to learn, practice, and grow.
          </p>
         
        </div>
      </div>

      {/* Right Side */}
      <div className="w-1/2 bg-zinc-900 overflow-y-hidden  flex flex-col justify-center items-center rounded-4xl p-12">
        <div className="w-full max-w-md">{children}</div>
      </div>
    </div>
  );
};

export default AuthLayout;
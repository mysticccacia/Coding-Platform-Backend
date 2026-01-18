// LoginForm.jsx
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { IoIosCreate } from "react-icons/io";
import { Link, useNavigate } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import {loginUser} from '../store/Slicer/authSlice'

const schema = z.object({
  email: z.string().email("Invalid email"),
  password: z.string().min(8, "Password is required"),
});


const LoginForm = () => {
  const [showPassword, setShowPassword] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: zodResolver(schema) });

  const dispatch = useDispatch();
    const navigate = useNavigate();
    const {isAuthenticated,loading,error} = useSelector((state)=>state.auth);

  const onSubmit = (data) => {
  const finalData = {
    ...data,
    emailId: data.email,
  };
  delete finalData.email;

  dispatch(loginUser(finalData));
};

  
    useEffect(()=>{
      if(isAuthenticated){
        navigate('/');
      }
    },[isAuthenticated,navigate]);

  return (
    <>
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <h2 className="text-2xl font-bold mb-4">Welcome Back</h2>

      <input placeholder="Email" type="email" {...register("email")}
        className="input input-bordered   border-none w-full" />
      {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}

      <div className="relative">
        <input placeholder="Password" type={showPassword ? "text" : "password"}
          {...register("password")} className="input input-bordered border-none  w-full pr-10" />
        <button type="button" onClick={() => setShowPassword(!showPassword)}
          className="absolute right-3 top-3 text-gray-500">
          {showPassword ? <FaEyeSlash /> : <FaEye />}
        </button>
      </div>
      {errors.password && <p className="text-red-500 text-sm">{errors.password.message}</p>}

      <div className="flex items-center justify-between">
        <label className="label cursor-pointer flex items-center gap-2">
          <input type="checkbox" className="checkbox" />
          <span className="label-text">Remember me</span>
        </label>
        <a href="#" className="text-sm text-blue-500 hover:underline">Forgot password?</a>
      </div>

      <button type="submit" className="btn bg-orange-500 hover:bg-orange-600 text-white w-full rounded-full">
        Login
      </button>
    </form>

    <div className="flex items-center gap-3 mt-20 ">
            <p>New User?</p>
            <Link to="/register"> <div className="flex items-center gap-1 text-zinc-200"><IoIosCreate/><span className="text-zinc-200 font-semibold">Register</span></div></Link>
        </div>
    </>
  );
};

export default LoginForm;
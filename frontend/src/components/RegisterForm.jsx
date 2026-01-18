import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useNavigate } from "react-router";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { FiLogIn } from "react-icons/fi";
import { useDispatch, useSelector } from "react-redux";
import { adminRegister, registerUser } from "../store/Slicer/authSlice";

const schema = z
  .object({
    firstName: z.string().min(1, "First name is required"),
    lastName: z.string().min(1, "Last name is required"),
    email: z.string().email("Invalid email"),
    password: z.string().min(8, "Password must be at least 8 characters"),
    adminCode: z.string().optional(),
  })
  .refine((data) => !(data.role === "admin" && !data.adminCode), {
    message: "Admin code is required for admin registration",
    path: ["adminCode"],
  });

const RegisterForm = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showCode, setShowCode] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated, loading, error } = useSelector(
    (state) => state.auth
  );

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: zodResolver(schema) });

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/");
    }
  }, [isAuthenticated, navigate]);

  const onSubmit = (data) => {
    const finalData = {
      ...data,
      emailId: data.email, 
      role: isAdmin ? "admin" : "user", // Assign role automatically
    };
    if (finalData.role == "admin") {
      dispatch(adminRegister(finalData));
    } else {
      dispatch(registerUser(finalData));
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Admin Toggle Button */}
        <div className="flex justify-center">
          <button
            type="button"
            className={`btn ${isAdmin ? "btn-warning" : "btn-outline"}`}
            onClick={() => setIsAdmin(!isAdmin)}
          >
            {isAdmin ? "Registering as Admin" : "Register as Admin"}
          </button>
        </div>

        <h2 className="text-2xl font-bold mb-4">Create an Account</h2>

        <input
          placeholder="First Name"
          {...register("firstName")}
          className="input input-bordered border-none  w-full"
        />
        {errors.firstName && (
          <p className="text-red-500 text-sm">{errors.firstName.message}</p>
        )}

        <input
          placeholder="Last Name"
          {...register("lastName")}
          className="input input-bordered  border-none  w-full"
        />
        {errors.lastName && (
          <p className="text-red-500 text-sm">{errors.lastName.message}</p>
        )}

        <input
          placeholder="Email"
          type="email"
          {...register("email")}
          className="input input-bordered  border-none  w-full"
        />
        {errors.email && (
          <p className="text-red-500 text-sm">{errors.email.message}</p>
        )}

        <div className="relative">
          <input
            placeholder="Password"
            type={showPassword ? "text" : "password"}
            {...register("password")}
            className="input input-bordered  border-none  w-full pr-10"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-3 text-gray-500"
          >
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </button>
        </div>
        {errors.password && (
          <p className="text-red-500 text-sm">{errors.password.message}</p>
        )}

        {/* Admin Code Input (Only if Admin) */}
        {isAdmin && (
          <>
            <div className="relative">
              <input
                placeholder="Admin Code"
                type={showCode ? "text" : "password"}
                {...register("adminCode")}
                className="input input-bordered border-none w-full pr-10"
              />
              <button
                type="button"
                onClick={() => setShowCode(!showCode)}
                className="absolute right-3 top-3 text-gray-500"
              >
                {showCode ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
            {errors.adminCode && (
              <p className="text-red-500 text-sm">{errors.adminCode.message}</p>
            )}
          </>
        )}

        <button
          type="submit"
          className="btn bg-orange-500 hover:bg-orange-600 text-white w-full rounded-full"
          disabled={loading}
        >
          {loading ? "Creating..." : "Create Account"}
        </button>
      </form>

      <div className="flex items-center gap-3 mt-15 ">
        <p>Already have an account?</p>
        <Link to="/login">
          {" "}
          <div className="flex items-center gap-1 text-zinc-300">
            <FiLogIn />
            <span className="text-zinc-300 font-semibold">Log In</span>
          </div>
        </Link>
      </div>
    </>
  );
};

export default RegisterForm;

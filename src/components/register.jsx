import { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { registerSchema } from "../validation/registerschema";

export default function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [registered, setRegistered] = useState("")
  const {register, handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(registerSchema),
    mode: "onTouched",
  });

  function onsubmit(data) {
    console.log(data);
    setRegistered("Registration successfully is done")
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <form
        onSubmit={handleSubmit(onsubmit)}
        className="w-full max-w-md bg-white p-6 rounded-2xl shadow-lg space-y-4">
            
        <h1 className="text-2xl font-bold text-center text-gray-800">
          Register Form
        </h1>
         {registered && (
                    <div className="bg-green-100 text-green-700 p-3 rounded-md text-sm">
                        {registered}
                    </div>
            )}
        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Name</label>
          <input
            type="text"
            placeholder="Full Name"
            {...register("fullName")}
            className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
              errors.fullName
                ? "border-red-500 focus:ring-red-300"
                : "border-gray-300 focus:ring-blue-400"
            }`}
          />
          <p className="text-sm text-red-500">
            {errors.fullName?.message}
          </p>
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Email</label>
          <input
            type="email"
            placeholder="example@gmail.com"
            {...register("email")}
            className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
              errors.email
                ? "border-red-500 focus:ring-red-300"
                : "border-gray-300 focus:ring-blue-400"
            }`}
          />
          <p className="text-sm text-red-500">
            {errors.email?.message}
          </p>
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Password</label>
          <input
            type={showPassword ? "text" : "password"}
            placeholder="password..."
            {...register("password")}
            className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
              errors.password
                ? "border-red-500 focus:ring-red-300"
                : "border-gray-300 focus:ring-blue-400"
            }`}
          />
          <p className="text-sm text-red-500">
            {errors.password?.message}
          </p>
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">
            Confirm Password
          </label>
          <input
            type={showPassword ? "text" : "password"}
            placeholder="password..."
            {...register("confirmPassword")}
            className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
              errors.confirmPassword
                ? "border-red-500 focus:ring-red-300"
                : "border-gray-300 focus:ring-blue-400"
            }`}
          />
          <p className="text-sm text-red-500">
            {errors.confirmPassword?.message}
          </p>
        </div>


        <div className="flex items-center space-x-2">
          <input
            type="checkbox"
            onChange={() => setShowPassword(!showPassword)}
            className="w-4 h-4"
          />
          <span className="text-sm text-gray-600">Show password</span>
        </div>

        
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition duration-200"
          >
          Submit
        </button>
      </form>
    </div>
  );
}
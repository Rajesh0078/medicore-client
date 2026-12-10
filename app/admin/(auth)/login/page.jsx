
"use client";

import React, { useEffect, useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { HugeiconsIcon } from "@hugeicons/react";
import { EyeOffIcon, ShieldCheckIcon, ViewIcon } from "@hugeicons/core-free-icons";
import { adminLoginAction } from "@/lib/actions/admin/loginAction";

const Login = () => {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [canShow, setCanShow] = useState(false);
  const [ip, setIp] = useState('');

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm({
    defaultValues: {
      email: "admin@medicore.com",
      password: "Rajesh@6080",
    },
  });

  const onSubmit = (data) => {
    const payload = {
      ...data,
      ip
    }
    startTransition(async () => {
      const result = await adminLoginAction(payload);
      if (result.success) {
        router.replace("/admin/overview");
      } else {
        setError("root", {
          message: result.message,
        });
      }
    });
  };

  useEffect(() => {
    const fetchIp = async () => {
      const response = await fetch('https://api.ipify.org?format=jsonp?callback=?');
      const ipAddress = await response.text()
      setIp(ipAddress)
    }
    fetchIp()
  }, [])

  return (
    <div className="flex items-center justify-center flex-col h-full">
      <div className="w-full max-w-md">
        <div className="mb-8">
          <h1 className="text-4xl font-semibold mb-1">
            Welcome Back
          </h1>
          <h4 className="text-slate-600">
            Sign in to your MediCore platform to continue.
          </h4>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">

          {/* Email */}
          <div className="h-20">
            <label className="block text-sm mb-1">
              Email Address
            </label>

            <input
              type="email"
              placeholder="admin@medicore.com"
              className={errors.email && 'border-red-500!'}
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^\S+@\S+\.\S+$/,
                  message: "Enter a valid email",
                },
              })}
            />

            {errors.email && (
              <p className="text-red-500 text-xs mt-1">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Password */}
          <div className="h-20">
            <div className="flex justify-between">
              <label className="block text-sm mb-1">
                Password
              </label>
              <button type="button" className="text-blue-600">Forgot password?</button>
            </div>

            <div className="relative">
              <input
                type={canShow ? 'text' : 'password'}
                className={errors.password && 'border-red-500!'}
                placeholder="Enter your password"
                {...register("password", {
                  required: "Password is required",
                  pattern: {
                    value: /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
                    message: "Invalid Password",
                  },
                })}
              />

              <button type="button" className="absolute right-3 top-1/2 -translate-y-1/2" onClick={() => setCanShow(!canShow)}>
                <HugeiconsIcon icon={canShow ? EyeOffIcon : ViewIcon} size={18} className="text-slate-400" />
              </button>
            </div>

            {errors.password && (
              <p className="text-red-500 text-xs mt-1">
                {errors.password.message}
              </p>
            )}
          </div>

          <div className="flex items-center ">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                {...register("rememberMe")}
                className="w-4! h-4! rounded border-slate-300! accent-blue-600 cursor-pointer"
              />
              <span className="text-sm text-slate-500 mt-1">
                Keep me signed in on this device
              </span>
            </label>
          </div>

          {/* API Error */}
          {errors.root && (
            <p className="text-red-500 text-xs">
              {errors.root.message}
            </p>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={isPending}
            className="w-full bg-blue-600 text-white h-9 mt-2 rounded-lg font-medium hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {isPending ? "Signing in..." : "Sign In"}
          </button>

        </form>

        <div className="my-4 text-center text-slate-500">Or</div>

        <button
          type="button"
          disabled={isPending}
          className="w-full bg-slate-50 border border-slate-300 h-9 rounded-xl font-medium disabled:opacity-60 disabled:cursor-not-allowed"
        >
          Continue with single sign in
        </button>

        <div className="flex gap-1 text-[12px] text-slate-500 mt-6">
          <HugeiconsIcon icon={ShieldCheckIcon} size={20} />
          Your account is protected with two-step verification. You will be asked for a code after you sign in
        </div>
      </div>
    </div>
  );
};

export default Login;

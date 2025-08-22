"use client";
import React from "react";
import Link from "next/link";

import { registerUser } from "@/app/action/auth/registerUser";
// import SocialLogin from "@/app/login/components/SocialLogin";
export default function RegisterForm() {
  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const name = form.name.value;
    const email = form.email.value;
    const password = form.password.value;
    await registerUser({ name, email, password });
  };
  return (
    <form onSubmit={handleSubmit} className="w-1/2 mx-auto justify-center  space-y-8">
      <label className="form-control w-full">
        <div className="label w-full">
          <span className="label-text  font-bold">Name</span>
        </div>
        <input
          type="text"
          placeholder="Type here"
          className="input input-bordered w-full"
          name="name"
        />
      </label>
      <label className="form-control w-full">
        <div className="label w-full">
          <span className="label-text  font-bold">Email</span>
        </div>
        <input
          type="text"
          name="email"
          placeholder="Type here"
          className="input input-bordered w-full"
        />
      </label>
      <label className="form-control w-full">
        <div className="label w-full">
          <span className="label-text font-bold">Password</span>
        </div>
        <input
          type="password"
          name="password"
          placeholder="Type here"
          className="input input-bordered w-full"
        />
      </label>
      <button className="w-full mt-2 h-12 bg-white text-black font-bold">
        Sign Up
      </button>
      <p className="text-center">Or Sign In with</p>
      {/* <SocialLogin /> */}
      <p className="text-center">
        Don't Have an account?{" "}
        <Link href="/login" className="text-white font-bold">
          Login
        </Link>
      </p>
    </form>
  );
}
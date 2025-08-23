"use client";
import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { registerUser } from "@/app/action/auth/registerUser";
import Swal from "sweetalert2";

export default function RegisterForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const name = form.name.value;
    const email = form.email.value;
    const password = form.password.value;

    

    try {
      const res = await registerUser({ name, email, password });

      if (res?.insertedId) {
        setLoading(true); // 🔥 start loading
        Swal.fire({
          icon: "success",
          title: "Registered Successfully",
          text: "Redirecting to homepage...",
          timer: 2000,
          showConfirmButton: false,
        });

        setTimeout(() => {
          router.push("/"); // redirect after delay
        }, 2000);

        form.reset();
      } else {
        Swal.fire({
          icon: "error",
          title: "Failed",
          text: "Something went wrong!",
        });
      }
    } catch (err) {
      console.log(err);
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Something went wrong!",
      });
    } finally {
      setLoading(false); // 🔥 stop loading
    }
  };

  return (
    <div className="relative w-full min-h-screen flex items-center justify-center">
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50">
          <div className="w-12 h-12 border-4 border-t-transparent border-white rounded-full animate-spin"></div>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="w-1/2 mx-auto justify-center space-y-8 z-10"
      >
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
        <button
          disabled={loading}
          className="w-full mt-2 h-12 bg-white text-black font-bold"
        >
          {loading ? "Registering..." : "Sign Up"}
        </button>
        <p className="text-center">Or Sign In with</p>
        <p className="text-center">
          Don't Have an account?{" "}
          <Link href="/login" className="text-white font-bold">
            Login
          </Link>
        </p>
      </form>
    </div>
  );
}

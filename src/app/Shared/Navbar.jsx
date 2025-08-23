"use client";
import Link from "next/link";
import React from "react";
import { signOut, useSession } from "next-auth/react";
import { usePathname, useRouter } from "next/navigation";
import Swal from "sweetalert2";

export default function Navbar() {
  const { data: session, status } = useSession();
  const pathname = usePathname();
  const router = useRouter();

  // Active link function
  const getLinkClass = (path) =>
    `px-3 py-2 rounded ${
      pathname === path
        ? "text-white font-extrabold"
        : "text-white  hover:text-blue-700 hover:bg-blue-100"
    }`;

  const handleLogout = async () => {
    await signOut({ redirect: false }); // prevent default redirect
    Swal.fire({
      icon: "success",
      title: "Logged out successfully!",
      showConfirmButton: false,
      timer: 1500,
    });
    router.push("/login");
  };

  return (
    <div className="navbar bg-base-300  sticky top-0  ">
      {/* Navbar Start */}
      <div className="navbar-start">
        <div className="dropdown">
       {/*    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />
            </svg>
          </div> */}
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-black rounded-box mt-3 w-52 p-2 shadow"
          >
            <li>
              <Link href="/" className={getLinkClass("/")}>
                Home
              </Link>
            </li>
            <li>
              <Link href="/products" className={getLinkClass("/products")}>
                Products
              </Link>
            </li>
            <li>
              <Link
                href="/dashboard/add-product"
                className={getLinkClass("/dashboard/add-product")}
              >
                Add Products
              </Link>
            </li>
          </ul>
        </div>
        <Link href="/" className="btn btn-ghost text-xl">
          CoffeeLover
        </Link>
      </div>

      {/* Navbar Center */}
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
          <li>
            <Link href="/" className={getLinkClass("/")}>
              Home
            </Link>
          </li>
          <li>
            <Link href="/products" className={getLinkClass("/products")}>
              Products
            </Link>
          </li>
          <li>
            <Link
              href="/dashboard/add-product"
              className={getLinkClass("/dashboard/add-product")}
            >
              Add Products
            </Link>
          </li>
        </ul>
      </div>

      {/* Navbar End */}
      <div className="navbar-end gap-2">
        {status === "authenticated" ? (
          <button
            onClick={handleLogout}
            className="cursor-pointer px-4 py-2 text-sm font-medium text-white bg-red-600 border border-red-600 rounded-lg 
             hover:bg-red-50 hover:text-red-600 hover:border-red-600 transition-colors duration-200 shadow-sm"
          >
            Logout
          </button>
        ) : (
          <div className="flex gap-2">
            <Link
              href="/login"
              className="cursor-pointer px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-blue-600 rounded-lg 
               hover:bg-blue-50 hover:text-blue-600 hover:border-blue-600 transition-colors duration-200 shadow-sm"
            >
              Login
            </Link>
            <Link
              href="/register"
              className="cursor-pointer px-4 py-2 text-sm font-medium text-blue-600 bg-transparent border border-blue-600 rounded-lg 
               hover:bg-blue-50 hover:text-blue-600 transition-colors duration-200 shadow-sm"
            >
              Register
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

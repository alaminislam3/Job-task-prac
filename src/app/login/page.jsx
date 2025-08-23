import Image from "next/image";

import React from "react";

import LoginForm from "./components/loginFrom";

export default function LoginPage() {
  return (
    <>
      <h1 className="text-3xl font-bold text-center py-20">Login</h1>
      <section className="container ">
        {/* Left Section */}
        

        {/* Right Section */}
        <div className=" flex justify-center items-center">
          <LoginForm />
        </div>
      </section>
    </>
  );
}
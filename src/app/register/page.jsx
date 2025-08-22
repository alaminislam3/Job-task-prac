import Image from "next/image";

import React from "react";
import RegisterForm from "./components/Registerform";


export default function RegisterPage() {
  return (
    <>
      <h1 className="text-3xl font-bold text-center my-8">Register</h1>
      <section className="container mx-auto ">
        {/* Left Section */}
        

        {/* Right Section */}
        <div className=" flex justify-center items-center">
        <RegisterForm />
        </div>
      </section>
    </>
  );
}
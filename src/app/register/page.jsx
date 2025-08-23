import Image from "next/image";

import React from "react";
import RegisterForm from "./components/Registerform";


export default function RegisterPage() {
  return (
    <>
      <h1 className="text-3xl font-bold text-center py-20 ">Register</h1>
      <section className="container">
        {/* Left Section */}
        

        {/* Right Section */}
        <div className=" flex justify-center items-center">
        <RegisterForm />
        </div>
      </section>
    </>
  );
}
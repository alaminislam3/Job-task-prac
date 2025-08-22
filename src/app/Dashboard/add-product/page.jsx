/* "use client";

import AddProductForm from "@/app/component/AddProductForm";
import { useSession } from "next-auth/react";
import { redirect } from "next/navigation";


export default function AddProductPage() {
  const { data: session, status } = useSession();

  
  if (status === "loading") {
    return <p className="text-center py-10">Checking authentication...</p>;
  }

  
  if (!session) {
    redirect("/login");
  }

  return (
    <div className="max-w-2xl mx-auto py-10">
      <h1 className="text-2xl font-bold mb-5">Add New Product</h1>
      <AddProductForm />
    </div>
  );
}
 */
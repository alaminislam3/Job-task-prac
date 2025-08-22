/* "use client";

import { useState } from "react";

export default function AddProductForm() {
  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    img: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch("/api/products", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });

    if (res.ok) {
      alert("✅ Product added successfully!");
      setForm({ name: "", description: "", price: "", img: "" });
    } else {
      alert("❌ Failed to add product.");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-base-200 p-6 rounded-xl shadow-md space-y-4"
    >
      <input
        type="text"
        name="name"
        placeholder="Product Name"
        value={form.name}
        onChange={handleChange}
        className="input input-bordered w-full"
        required
      />
      <textarea
        name="description"
        placeholder="Description"
        value={form.description}
        onChange={handleChange}
        className="textarea textarea-bordered w-full"
        required
      />
      <input
        type="number"
        name="price"
        placeholder="Price"
        value={form.price}
        onChange={handleChange}
        className="input input-bordered w-full"
        required
      />
      <input
        type="text"
        name="img"
        placeholder="Image URL"
        value={form.img}
        onChange={handleChange}
        className="input input-bordered w-full"
        required
      />
      <button type="submit" className="btn btn-primary w-full">
        Add Product
      </button>
    </form>
  );
}
 */
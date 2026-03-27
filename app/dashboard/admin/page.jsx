"use client";
import { useEffect, useState } from "react";
import Layout from "@/components/Layout";

export default function AdminDashboard() {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  useEffect(() => { fetch("/api/products").then(r => r.json()).then(setProducts); }, []);

  async function addProduct() {
    await fetch("/api/products", { method: "POST", body: JSON.stringify({ name, price: parseFloat(price) }) });
    setName(""); setPrice("");
    setProducts(await fetch("/api/products").then(r => r.json()));
  }

  async function deleteProduct(id) {
    await fetch(`/api/products/${id}`, { method: "DELETE" });
    setProducts(products.filter(p => p.id !== id));
  }

  return (
    <Layout>
      <h1 className="text-2xl font-bold mb-6">Admin Dashboard</h1>
      <div className="flex gap-4 mb-6">
        <input type="text" placeholder="Product Name" value={name} onChange={e=>setName(e.target.value)} className="border p-2 rounded w-1/3"/>
        <input type="number" placeholder="Price" value={price} onChange={e=>setPrice(e.target.value)} className="border p-2 rounded w-1/3"/>
        <button onClick={addProduct} className="bg-blue-500 text-white p-2 rounded hover:bg-blue-600">Add Product</button>
      </div>
      <div className="grid grid-cols-3 gap-4">
        {products.map(p => (
          <div key={p.id} className="bg-white p-4 rounded shadow">
            <h3 className="font-bold">{p.name}</h3>
            <p>${p.price}</p>
            <button onClick={()=>deleteProduct(p.id)} className="mt-2 bg-red-500 text-white p-1 rounded hover:bg-red-600">Delete</button>
          </div>
        ))}
      </div>
    </Layout>
  );
}
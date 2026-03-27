"use client";
import { useEffect, useState } from "react";
import Layout from "@/components/Layout";

export default function UserDashboard() {
  const [products, setProducts] = useState([]);
  useEffect(() => { fetch("/api/products").then(r => r.json()).then(setProducts); }, []);

  return (
    <Layout>
      <h1 className="text-2xl font-bold mb-6">User Dashboard</h1>
      <div className="grid grid-cols-3 gap-4">
        {products.map(p => (
          <div key={p.id} className="bg-white p-4 rounded shadow">
            <h3 className="font-bold">{p.name}</h3>
            <p>${p.price}</p>
          </div>
        ))}
      </div>
    </Layout>
  );
}
"use client";
export default function Layout({ children }) {
  return (
    <div className="min-h-screen bg-gray-100 flex">
      <aside className="w-64 bg-white p-4 shadow-lg">
        <h2 className="text-xl font-bold mb-4">SaaS Dashboard</h2>
        <nav className="flex flex-col gap-2">
          <a href="/dashboard" className="hover:text-blue-500">User Dashboard</a>
          <a href="/dashboard/admin" className="hover:text-blue-500">Admin Dashboard</a>
        </nav>
      </aside>
      <main className="flex-1 p-6">{children}</main>
    </div>
  );
}
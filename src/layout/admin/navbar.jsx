import React from 'react'

function Navbar() {
  return (
    <nav className="bg-blue-700 text-white py-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center px-6">
        <h1 className="text-xl font-bold">Admin Panel</h1>
        <ul className="flex gap-6">
          <li><a href="/admin">Dashboard</a></li>
          <li><a href="/admin/products">Products</a></li>
        </ul>
      </div>
    </nav>
  )
}

export default Navbar

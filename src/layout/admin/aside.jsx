import React from 'react'
import { Link } from 'react-router-dom'

function Aside() {
  return (
    <aside className="w-64 bg-blue-800 text-white h-screen p-5 flex flex-col gap-4">
      <h2 className="text-2xl font-bold mb-6">Menu</h2>
      <Link to="/admin" className="hover:bg-blue-700 p-2 rounded">Dashboard</Link>
      <Link to="/admin/products" className="hover:bg-blue-700 p-2 rounded">Products</Link>
    </aside>
  )
}

export default Aside

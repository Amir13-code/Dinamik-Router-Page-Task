import React from 'react'

function Products() {
  const products = [
    { id: 1, name: "Laptop", price: "$1200" },
    { id: 2, name: "Phone", price: "$800" },
    { id: 3, name: "Headphones", price: "$200" },
  ]

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4 text-blue-700">Products</h1>
      <table className="w-full border-collapse bg-white shadow rounded-lg">
        <thead>
          <tr className="bg-blue-100 text-left">
            <th className="p-3">ID</th>
            <th className="p-3">Name</th>
            <th className="p-3">Price</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.id} className="border-t hover:bg-blue-50">
              <td className="p-3">{p.id}</td>
              <td className="p-3">{p.name}</td>
              <td className="p-3">{p.price}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default Products

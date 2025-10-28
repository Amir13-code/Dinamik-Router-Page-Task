import React from 'react'

function Dashboard() {
  return (
    <div className="p-6 bg-white rounded-lg shadow-md">
      <h1 className="text-3xl font-bold text-blue-700 mb-4">Admin Dashboard</h1>
      <p className="text-gray-700">
        Welcome back, admin! Here’s your latest activity summary.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
        <div className="p-4 bg-blue-100 rounded shadow">
          <h2 className="text-xl font-semibold text-blue-700">Users</h2>
          <p className="text-gray-700 mt-2">120 active users</p>
        </div>
        <div className="p-4 bg-green-100 rounded shadow">
          <h2 className="text-xl font-semibold text-green-700">Sales</h2>
          <p className="text-gray-700 mt-2">$4,500 revenue</p>
        </div>
        <div className="p-4 bg-yellow-100 rounded shadow">
          <h2 className="text-xl font-semibold text-yellow-700">Orders</h2>
          <p className="text-gray-700 mt-2">34 new orders</p>
        </div>
      </div>
    </div>
  )
}

export default Dashboard

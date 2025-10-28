import React from 'react'

function Home() {
  return (
    <div className="text-center">
      <h1 className="text-4xl font-bold text-blue-600 mb-4">Welcome to MySite!</h1>
      <p className="text-gray-600 text-lg">
        Explore our services and learn more about what we do.
      </p>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
          <h2 className="text-xl font-semibold mb-2 text-blue-600">Web Development</h2>
          <p className="text-gray-700">Modern, fast and responsive websites.</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
          <h2 className="text-xl font-semibold mb-2 text-blue-600">UI/UX Design</h2>
          <p className="text-gray-700">Clean and user-friendly interfaces.</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
          <h2 className="text-xl font-semibold mb-2 text-blue-600">SEO Optimization</h2>
          <p className="text-gray-700">Boost your visibility and ranking.</p>
        </div>
      </div>
    </div>
  )
}

export default Home

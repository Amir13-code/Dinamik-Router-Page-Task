import React from 'react'

function Services() {
  const services = [
    { title: "Web Development", desc: "Modern, fast and responsive websites." },
    { title: "UI/UX Design", desc: "Clean and user-friendly interfaces." },
    { title: "SEO Optimization", desc: "Boost your visibility and ranking." },
  ]

  return (
    <div className="grid md:grid-cols-3 gap-6">
      {services.map((service, i) => (
        <div
          key={i}
          className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition"
        >
          <h3 className="text-xl font-semibold mb-2 text-blue-600">{service.title}</h3>
          <p className="text-gray-700">{service.desc}</p>
        </div>
      ))}
    </div>
  )
}

export default Services

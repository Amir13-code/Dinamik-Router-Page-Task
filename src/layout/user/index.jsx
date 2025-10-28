import Navbar from './navbar'
import Footer from './footer'
import { Outlet } from 'react-router-dom'

function UserLayout() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Navbar />
      <main className="flex-1 container mx-auto px-6 py-8">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default UserLayout

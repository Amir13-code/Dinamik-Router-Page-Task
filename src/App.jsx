import { Route, Routes } from 'react-router'
import Home from './pages/user/home'
import Dashboard from './pages/admin/dashboard'
import About from './pages/user/about'
import Products from './pages/admin/products'
import UserLayout from './layout/user'
import AdminLayout from './layout/admin'
import NotFound from './pages/notfound'
import PrivateRouter from './provider/privaterouter'
import Services from './pages/user/services/services'

function App() {
  return (
    <Routes>
      <Route path='/' element={<UserLayout />}>
        <Route index element={<Home />} />
        <Route path='about' element={<About />} />
        <Route path='services' element={<Services />} />
      </Route>
      <Route
        path='/admin'
        element={
          <PrivateRouter>
            <AdminLayout />
          </PrivateRouter>
        }
      >
        <Route index element={<Dashboard />} />
        <Route path='products' element={<Products />} />
      </Route>
      <Route path='*' element={<NotFound />} />
    </Routes>
  )
}

export default App

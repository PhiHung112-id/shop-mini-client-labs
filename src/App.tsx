import { Routes, Route, useLocation } from 'react-router'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import CatalogPage from './pages/CatalogPage'
import ProductDetailPage from './pages/ProductDetailPage'
import CartPage from './pages/CartPage'
import AboutPage from './pages/AboutPage'
import NotFoundPage from './pages/NotFoundPage'
import './OriginalShowroom.css'
import './Lab4Showroom.css'
import './Lab7.css'
import './Lab8.css'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import MyOrdersPage from './pages/MyOrdersPage'
import PasswordPage from './pages/PasswordPage'
import AdminProductsPage from './pages/admin/AdminProductsPage'
import AdminOrdersPage from './pages/admin/AdminOrdersPage'
import ProtectedRoute from './components/ProtectedRoute'
import CheckoutPage from './pages/CheckoutPage'
import OrderSuccessPage from './pages/OrderSuccessPage'

export default function App() {
  const location = useLocation()
  const showCart = location.pathname === '/cart'

  const background = showCart
    ? location.state?.background || '/'
    : location

  return (
    <>
      <Routes location={background}>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="products" element={<CatalogPage key="catalog" />} />
          <Route path="search" element={<CatalogPage key="search" search />} />
          <Route path="category/:name" element={<CatalogPage key="category" />} />
          <Route path="products/:id" element={<ProductDetailPage />} />
          <Route path="checkout" element={<ProtectedRoute><CheckoutPage /></ProtectedRoute>} />
          <Route path="orders/:id" element={<ProtectedRoute><OrderSuccessPage /></ProtectedRoute>} />
          <Route path="login" element={<LoginPage />} />
          <Route path="register" element={<RegisterPage />} />
          <Route path="my-orders" element={<ProtectedRoute><MyOrdersPage /></ProtectedRoute>} />
          <Route path="password" element={<ProtectedRoute><PasswordPage /></ProtectedRoute>} />
          <Route path="admin/products" element={<ProtectedRoute role="admin"><AdminProductsPage /></ProtectedRoute>} />
          <Route path="admin/orders" element={<ProtectedRoute role="admin"><AdminOrdersPage /></ProtectedRoute>} />
          <Route path="about" element={<AboutPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>

      {showCart && (
        <Routes>
          <Route path="cart" element={<CartPage />} />
        </Routes>
      )}
    </>
  )
}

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
          <Route path="checkout" element={<CheckoutPage />} />
          <Route path="orders/:id" element={<OrderSuccessPage />} />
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

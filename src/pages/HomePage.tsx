import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router'
import Banner from '../components/Banner'
import CategoryList from '../components/CategoryList'
import ProductList from '../components/ProductList'
import WheelLoader from '../components/WheelLoader'
import type { Product } from '../data/products'
import { getProducts } from '../services/productService'
import { filterProducts, getCategories } from '../utils/product'

export default function HomePage() {
  const navigate = useNavigate()
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    getProducts()
      .then(setProducts)
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <WheelLoader />
  if (error) return <p className="container status error">{error}</p>

  const cheap = filterProducts(products, {
    maxPrice: 1000000000, sort: 'asc'
  })
  const porsche = filterProducts(products, { category: 'Porsche' })
  const lowStock = products.filter(p => p.stock >= 1 && p.stock <= 5)

  return (
    <>
      <div className="home is-overview original-home">
        <Banner />
        <CategoryList categories={getCategories(products)}
          selected=""
          onSelect={name => navigate(
            `/category/${encodeURIComponent(name)}`
          )} />
      </div>

      <ProductList title="Sản phẩm nổi bật" items={products} />
      <ProductList title="Xe dưới 1 tỷ đồng" items={cheap} />
      <ProductList title="Xe Porsche" items={porsche} />
      <ProductList title="Sản phẩm sắp hết hàng" items={lowStock} />
    </>
  )
}
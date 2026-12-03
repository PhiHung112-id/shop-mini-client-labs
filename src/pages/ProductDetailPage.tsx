import { useEffect, useState } from 'react'
import { Link, useParams, useNavigate, useLocation } from 'react-router'
import type { Product } from '../data/products'
import { getProducts } from '../services/productService'
import { shortPrice } from '../utils/format'
import { useCart } from '../hooks/useCart'
import PageFrame from '../components/PageFrame'
import CarGallery from '../components/CarGallery'
import ProductList from '../components/ProductList'
import WheelLoader from '../components/WheelLoader'

export default function ProductDetailPage() {
  const { id } = useParams()
  return <ProductDetail key={id} id={Number(id)} />
}

function ProductDetail({ id }: { id: number }) {
  const navigate = useNavigate()
  const location = useLocation()
  const { items, add } = useCart()

  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [quantity, setQuantity] = useState(1)

  useEffect(() => {
    getProducts()
      .then(setProducts)
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  const product = products.find(p => p.id === id)

  if (loading) return <WheelLoader />
  if (error) return <p className="container status error">{error}</p>

  if (!product) {
    return (
      <div className="container status">
        <p>Không tìm thấy sản phẩm.</p>
        <Link to="/products">Về kho xe</Link>
      </div>
    )
  }

  const current = items.find(item =>
    item.product.id === product.id)?.quantity ?? 0

  const available = product.stock - current

  const similar = products.filter(p =>
    p.category === product.category && p.id !== product.id
  ).slice(0, 3)

  return (
    <PageFrame title={product.name} category={product.category}
      type="vehicle" backTo="/products">

      <header className="vehicle-heading">
        <div>
          <p className="vehicle-stock-code">
            {product.year} · {product.stockCode}
          </p>
          <h1>{product.name}</h1>
        </div>

        <div className="vehicle-status">
          <p className="stock-state">
            {product.stock > 0 ? 'Có sẵn trong kho demo' : 'Hết hàng'}
          </p>
          <p>Còn lại: {product.stock} xe</p>
        </div>
      </header>

      <CarGallery product={product} />

      <div className="vehicle-pricebar">
        <div className="price-block">
          <strong>{shortPrice(product.price)}</strong>
          <span>Giá minh họa</span>
        </div>

        <div className="vehicle-price-actions">
          {available > 0 ? <>
            <input type="number" min={1} max={available}
              aria-label="Số lượng"
              value={Math.min(quantity, available)}
              onChange={e => setQuantity(
                Math.max(1, Math.min(
                  available, Math.floor(Number(e.target.value) || 1)
                ))
              )} />

            <button className="button button-primary" onClick={() => {
              add(product, Math.min(quantity, available))
              navigate('/cart', { state: { background: location } })
            }}>Mua ngay</button>
          </> : <button className="button button-outline" disabled>
            {product.stock === 0 ? 'Hết hàng' : 'Đã đủ tồn kho'}
          </button>}
        </div>
      </div>

      <div className="vehicle-information">
        <section>
          <h2>Cấu hình</h2>
          <dl className="spec-list">
            {Object.entries(product.specs || {})
              .filter(([, value]) => value)
              .map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
          </dl>
        </section>

        <section>
          <h2>Về mẫu xe</h2>
          <p>{product.description}</p>
        </section>
      </div>

      <ProductList title="Sản phẩm tương tự" items={similar} />
    </PageFrame>
  )
}
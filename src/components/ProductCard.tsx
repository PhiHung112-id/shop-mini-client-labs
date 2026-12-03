import { Link } from 'react-router'
import type { Product } from '../data/products'
import { formatPrice } from '../utils/format'
import { useCart } from '../hooks/useCart'

export default function ProductCard({ product }: { product: Product }) {
  const { add, items } = useCart()
  const current = items.find(
    item => item.product.id === product.id
  )?.quantity ?? 0

  const outOfStock = product.stock === 0
  const fullStock = current >= product.stock

  return (
    <article className="product-card">
      <Link className="product-image" to={`/products/${product.id}`}>
        <img className="front-image" src={product.image}
          alt={product.name} loading="lazy" />
        <img className="rear-image"
          src={product.image.replace('-exterior.jpg', '-rear.jpg')}
          alt="" loading="lazy" />
      </Link>
      <div className="product-body">
        <span className="product-category">{product.category}</span>
        <Link to={`/products/${product.id}`}>
          <h3>{product.name}</h3>
        </Link>
        <p className="product-price">{formatPrice(product.price)}</p>
        <button className="btn" disabled={fullStock}
          onClick={() => add(product)}>
          {outOfStock ? 'Hết hàng' : fullStock
            ? 'Đã đủ tồn kho' : 'Thêm vào giỏ'}
        </button>
      </div>
    </article>
  )
}
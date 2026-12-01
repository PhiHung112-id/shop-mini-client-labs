import type { Product } from '../data/products'
import { formatPrice } from "../utils/format"

type Props = { product: Product }
export default function ProductCard({ product }: Props) {
  const outOfStock = product.stock === 0
  return <article className="product-card">
    <div className="product-image">
      <img className="front-image" src={product.image} alt={product.name} loading="lazy" decoding="async" />
      <img className="rear-image" src={product.image.replace('-exterior.jpg', '-rear.jpg')} alt="" aria-hidden="true" loading="lazy" decoding="async" />
    </div>
    <div className="product-body">
      <span className="product-category">{product.category}</span><h3>{product.name}</h3>
      <p className="product-price">{formatPrice(product.price)}</p>
      <button type="button" className="btn" disabled={outOfStock}>{outOfStock ? "Hết hàng" : "Thêm vào giỏ"}</button>
    </div>
  </article>
}

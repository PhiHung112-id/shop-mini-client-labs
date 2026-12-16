import { useState } from 'react'
import type { CSSProperties } from 'react'
import { Link } from 'react-router'
import type { Product } from '../data/products'
import { useCart } from '../hooks/useCart'
import { shortPrice } from '../utils/format'

type Props = {
  products: Product[]
  page: number
  totalPages: number
  columns: number
  onPageChange: (page: number) => void
}

export default function CatalogList({ products, page, totalPages, columns, onPageChange }: Props) {
  const { items, add } = useCart()
  const [highlight, setHighlight] = useState<number>()

  if (!products.length) return <p className="catalog-empty">Không tìm thấy xe phù hợp.</p>
  const active = products.some(p => p.id === highlight)
    ? highlight : products[Math.min(1, products.length - 1)].id

  function step(direction: number) {
    const next = page + direction
    if (next >= 1 && next <= totalPages) onPageChange(next)
  }

  return (
    <>
      <section className="catalog-gallery api-catalog-gallery"
        style={{ '--catalog-columns': columns } as CSSProperties}>
        <button className="button icon-button catalog-step catalog-prev"
          onClick={() => step(-1)} disabled={page <= 1}
          aria-label="Trang trước"><span /></button>

        <div className="catalog-track" tabIndex={0}
          onKeyDown={e => {
            if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
              e.preventDefault()
              step(e.key === 'ArrowLeft' ? -1 : 1)
            }
          }}>
          <div className="catalog-page">
            {products.map(p => {
            const quantity = items.find(
              item => item.product.id === p.id
            )?.quantity ?? 0

            return (
              <article key={p.id}
                className={`catalog-exhibit ${active === p.id ? 'is-current' : ''}`}
                onMouseEnter={() => setHighlight(p.id)}
                onFocus={() => setHighlight(p.id)}>

                <Link className="catalog-picture" to={`/products/${p.id}`}>
                  <img className="catalog-picture-fill" src={p.image} alt="" />
                  <img className="catalog-picture-car" src={p.image}
                    alt={p.name} loading="lazy" />
                </Link>

                <div className="catalog-car-info">
                  <h2><Link to={`/products/${p.id}`}>{p.name}</Link></h2>

                  <ul className="catalog-car-meta">
                    {p.year && <li>{p.year}</li>}
                    {p.odo !== undefined &&
                      <li>{p.odo.toLocaleString('vi-VN')} km</li>}
                    {p.fuel && <li>{p.fuel}</li>}
                    {p.stockCode && <li>{p.stockCode}</li>}
                  </ul>

                  <div className="catalog-car-footer">
                    <div className="card-price">
                      <strong>{shortPrice(p.price)}</strong>
                    </div>

                    <div className="catalog-car-actions">
                      <button className="button button-outline"
                        disabled={quantity >= p.stock}
                        onClick={() => add(p)}>
                        {p.stock === 0 ? 'Hết hàng'
                          : quantity >= p.stock ? 'Đã đủ tồn kho'
                          : 'Thêm vào giỏ'}
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            )
            })}
          </div>
        </div>

        <button className="button icon-button catalog-step catalog-next"
          onClick={() => step(1)} disabled={page >= totalPages}
          aria-label="Trang sau"><span /></button>
      </section>
      <p className="catalog-page-count api-catalog-count" aria-live="polite">Trang {page}/{totalPages}</p>
    </>
  )
}

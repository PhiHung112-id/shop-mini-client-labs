import { useState } from 'react'
import type { CSSProperties } from 'react'
import { Link } from 'react-router'
import type { Product } from '../data/products'
import { useCarousel } from '../hooks/useCarousel'
import { useCart } from '../hooks/useCart'
import { shortPrice } from '../utils/format'

export default function CatalogList({ products }: { products: Product[] }) {
  const { items, add } = useCart()
  const { size, pages, page, track, step, onScroll } =
    useCarousel(products, 'product')
  const [highlight, setHighlight] = useState<number>()

  if (!products.length) {
    return <p className="catalog-empty">Không tìm thấy xe phù hợp.</p>
  }

  return (
    <>
      <section className="catalog-gallery"
        style={{ '--catalog-columns': size } as CSSProperties}>

        <button className="button icon-button catalog-step catalog-prev"
          onClick={() => step(-1)} disabled={pages.length <= 1}
          aria-label="Nhóm xe trước"><span /></button>

        <div className="catalog-track" ref={track}
          key={size} onScroll={onScroll} tabIndex={0}
          onKeyDown={e => {
            if (e.key === 'ArrowLeft') step(-1)
            if (e.key === 'ArrowRight') step(1)
          }}>

          {pages.map((group, index) => {
            const active = group.some(p => p.id === highlight)
              ? highlight : group[Math.min(1, group.length - 1)].id

            return (
              <div className="catalog-page" key={index}
                inert={index !== page}
                style={{ '--catalog-count': group.length } as CSSProperties}>

                {group.map(p => {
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
            )
          })}
        </div>

        <button className="button icon-button catalog-step catalog-next"
          onClick={() => step(1)} disabled={pages.length <= 1}
          aria-label="Nhóm xe tiếp"><span /></button>
      </section>

      <p className="catalog-page-count">{page + 1}/{pages.length}</p>
    </>
  )
}
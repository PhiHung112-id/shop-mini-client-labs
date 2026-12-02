import type { Product } from '../data/products'
import type { CSSProperties } from 'react'
import ProductCard from './ProductCard'
import { useCarousel } from '../hooks/useCarousel'

type Props = { title: string; items: Product[]; id?: string; onAdd: (product: Product) => void }

export default function ProductList({ title, items, id, onAdd }: Props) {
  const { size, pages, page, track, onScroll, step } = useCarousel(items, 'product')
  return (
    <section className="container" id={id} aria-label={title}>
      <div className="rail-heading">
        <h2 className="section-title">{title} <small className="product-count">({items.length})</small></h2>
        {items.length > 0 && <span className="rail-count" aria-live="polite">{page + 1}/{pages.length}</span>}
      </div>
      {items.length === 0 ? <p className="empty">Không tìm thấy sản phẩm phù hợp.</p> : (
        <div className="lab-carousel product-carousel" style={{ '--per-page': size } as CSSProperties}>
          <button type="button" className="rail-arrow rail-prev" aria-label={`${title}: trang trước`} onClick={() => step(-1)} disabled={pages.length <= 1}><span aria-hidden="true" /></button>
          <div className="lab-track product-track" ref={track} key={size} tabIndex={0} onScroll={onScroll} aria-label={`Danh sách ${title}`} onKeyDown={event => {
            if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') { event.preventDefault(); step(event.key === 'ArrowLeft' ? -1 : 1) }
          }}>
            {pages.map((group, index) => (
              <div className="product-grid lab-page" key={group[0].id} role="group" aria-label={`Trang ${index + 1}`} inert={index !== page}>
                {group.map(product => <ProductCard key={product.id} product={product} onAdd={onAdd} />)}
              </div>
            ))}
          </div>
          <button type="button" className="rail-arrow rail-next" aria-label={`${title}: trang tiếp`} onClick={() => step(1)} disabled={pages.length <= 1}><span aria-hidden="true" /></button>
        </div>
      )}
    </section>
  )
}

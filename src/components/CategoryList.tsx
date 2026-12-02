import { products } from '../data/products'
import { useCarousel } from '../hooks/useCarousel'
import type { CSSProperties } from 'react'

export default function CategoryList() {
  const categories = [...new Set(products.map(product => product.category))]
  const { size, pages, page, track, onScroll, step } = useCarousel(categories, 'brand')

  return (
    <section className="container hero-brands" aria-label="Danh mục hãng xe">
      <div className="rail-heading">
        <h2 className="section-title">Danh mục hãng xe</h2>
        <span className="rail-count" aria-live="polite">{page + 1}/{pages.length}</span>
      </div>
      <div className="lab-carousel brand-carousel" style={{ '--per-page': size } as CSSProperties}>
        <button type="button" className="rail-arrow brand-arrow rail-prev" aria-label="Nhóm hãng trước" onClick={() => step(-1)} disabled={pages.length <= 1}><span aria-hidden="true" /></button>
        <div className="brand-track lab-track" key={size} ref={track} onScroll={onScroll} tabIndex={0} aria-label="Các nhóm hãng xe" onKeyDown={event => {
          if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') { event.preventDefault(); step(event.key === 'ArrowLeft' ? -1 : 1) }
        }}>
          {pages.map((group, index) => (
            <div className="brand-page lab-page" key={group[0]} role="group" aria-label={`Nhóm hãng ${index + 1}`}>
              {group.map(category => {
                const slug = category.toLowerCase().replace(/\s+/g, '-')
                return <article className="brand-card" data-brand={slug} key={category}>
                  <span className="brand-card-reflection" aria-hidden="true" />
                  <div className="brand-card-content">
                    <img className="brand-logo" src={`/images/brands/${slug}.png`} alt={category} loading="lazy" decoding="async" />
                    <strong>{category}</strong>
                  </div>
                </article>
              })}
            </div>
          ))}
        </div>
        <button type="button" className="rail-arrow brand-arrow rail-next" aria-label="Nhóm hãng tiếp" onClick={() => step(1)} disabled={pages.length <= 1}><span aria-hidden="true" /></button>
      </div>
    </section>
  )
}

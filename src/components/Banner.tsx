import { useState } from 'react'
import { Link, useNavigate } from 'react-router'

export default function Banner() {
  const [keyword, setKeyword] = useState('')
  const navigate = useNavigate()

  return (
    <>
      <div className="hero-photos" aria-hidden="true">
        <div className="hero-art" data-showroom="true">
          <div className="hero-photo">
            <img className="hero-image"
              src="/images/backgrounds/showroom-lineup.jpg" alt="" />
          </div>
        </div>
      </div>

      <div className="hero-shade" />

      <section className="hero">
        <div className="hero-copy">
          <h1>
            <span className="hero-line">Xe bạn chọn,</span>
            <span className="hero-line">đường bạn đi.</span>
          </h1>

          <form className="hero-search" onSubmit={e => {
            e.preventDefault()
            navigate(keyword.trim()
              ? `/search?q=${encodeURIComponent(keyword.trim())}`
              : '/products')
          }}>
            <label className="search-field">
              <span className="search-icon" />
              <input type="search"
                aria-label="Tìm xe"
                placeholder="Nhập hãng hoặc mẫu xe"
                value={keyword}
                onChange={e => setKeyword(e.target.value)} />
            </label>

            <button className="button button-primary">
              <span>Tìm xe</span>
            </button>
          </form>

          <Link className="hero-buy-link" to="/products">Mua ngay →</Link>
        </div>
      </section>
    </>
  )
}
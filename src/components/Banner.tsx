import { Link } from 'react-router'

export default function Banner() {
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

          <Link className="button button-primary hero-buy-link" to="/products">Khám phá kho xe →</Link>
        </div>
      </section>
    </>
  )
}
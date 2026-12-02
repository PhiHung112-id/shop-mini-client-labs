import type { ReactNode } from 'react'

export default function Banner({ children }: { children?: ReactNode }) {
  return <section className="container banner" aria-label="Khuyến mãi"><div className="banner-copy">
    <h1><span>Xe bạn chọn,</span><span>đường bạn đi.</span></h1>
    <p>Khám phá các mẫu xe nổi bật và ưu đãi tại Đường Đua Showroom.</p>
    {children}
    <a href="#products" className="hero-buy-link">Mua ngay <span aria-hidden="true">→</span></a>
  </div></section>
}

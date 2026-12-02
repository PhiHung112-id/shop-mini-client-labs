import type { ReactNode } from 'react'

export default function Banner({ children }: { children?: ReactNode }) {
  return <section className="container banner" aria-label="Khuyến mãi"><div className="banner-copy">
    <h1>Xe bạn chọn, đường bạn đi.</h1>
    <p>Khám phá các mẫu xe nổi bật và ưu đãi tại Đường Đua Showroom.</p>
    {children}
    <a href="#products" className="btn">Mua ngay</a>
  </div></section>
}

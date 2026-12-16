import { Link } from 'react-router'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="footer-start">
        <span>Showroom Đường Đua</span>
      </div>

      <div className="footer-copy">
        <p>© {year} ShopMini · Bài tập môn Công nghệ lập trình hiện đại</p>
        <p>Hotline: 1900 0000 · Email: hotro@shopmini.vn</p>
      </div>

      <div className="footer-actions">
        <Link className="footer-link" to="/products">Kho xe</Link>
        <Link className="footer-link" to="/about">Giới thiệu</Link>
      </div>
    </footer>
  )
}
type Props = { cartCount: number; onCartClick: () => void }

export default function Header({ cartCount, onCartClick }: Props) {
  return <header className="header"><div className="container header-inner">
    <a className="logo" href="#top"><span>///</span> ĐƯỜNG ĐUA</a>
    <nav className="nav" aria-label="Điều hướng"><a href="#top">Trang chủ</a><a href="#products">Sản phẩm</a><a href="#about">Giới thiệu</a></nav>
    <button type="button" className="cart-link" onClick={onCartClick} aria-label={`Giỏ hàng (${cartCount})`}>
      <svg className="cart-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M2.5 3.5h3l2.4 11.2a2 2 0 0 0 2 1.6h8.7a2 2 0 0 0 2-1.7L22 7H6.3" />
        <circle cx="10" cy="20" r="1.25" />
        <circle cx="19" cy="20" r="1.25" />
      </svg>
      <span className="cart-label" aria-hidden="true">Giỏ hàng</span>
      <span className="cart-count" aria-hidden="true">{cartCount}</span>
    </button>
  </div></header>
}

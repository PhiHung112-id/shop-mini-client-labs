import { useLayoutEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { useCart } from '../hooks/useCart'
import Menu from './Menu'
import { useAuth } from '../hooks/useAuth'

export default function Header() {
  const { count } = useCart()
  const { user, logout } = useAuth()
  const { pathname } = useLocation()
  const [showMenu, setShowMenu] = useState(false)
  const [hover, setHover] = useState<number | null>(null)

  const nav = useRef<HTMLElement>(null)
  const rail = useRef<HTMLSpanElement>(null)

  const inCatalog = pathname.startsWith('/products')
    || pathname.startsWith('/category/')
    || pathname === '/search'

  const active = pathname === '/' ? 0
    : inCatalog ? 1
    : pathname === '/about' ? 2 : -1

  const target = hover ?? active

  // Di chuyển thanh nền đỏ theo mục menu.
  useLayoutEffect(() => {
    const n = nav.current
    const h = rail.current

    if (!n || !h) return

    function move() {
      if (!n || !h) return

      const item = n.querySelectorAll('a')[target]

      if (!item || !n.clientWidth) {
        h.style.opacity = '0'
        return
      }

      const nr = n.getBoundingClientRect()
      const br = item.getBoundingClientRect()

      h.style.left = `${br.left - nr.left}px`
      h.style.width = `${br.width}px`
      h.style.opacity = '1'
    }

    move()

    const observer = new ResizeObserver(move)
    observer.observe(n)

    return () => observer.disconnect()
  }, [target])

  return (
    <>
      <header className="site-header">
        <Link className="wordmark" to="/">
          <span className="mark"><i /><i /><i /></span>
          <span>ĐƯỜNG ĐUA</span>
        </Link>

        <nav className="primary-nav" ref={nav}
          aria-label="Điều hướng chính"
          onMouseLeave={() => setHover(null)}
          onBlur={e => {
            if (!e.currentTarget.contains(e.relatedTarget)) {
              setHover(null)
            }
          }}>

          <span className="primary-nav-highlight dd-nav-slider"
            ref={rail} aria-hidden="true" />

          <NavLink to="/" end
            className="primary-nav-page"
            onMouseEnter={() => setHover(0)}
            onFocus={() => setHover(0)}>
            <span>Trang chủ</span>
          </NavLink>

          <NavLink to="/products"
            onMouseEnter={() => setHover(1)}
            onFocus={() => setHover(1)}>
            <span>Kho xe</span>
          </NavLink>

          <NavLink to="/about"
            onMouseEnter={() => setHover(2)}
            onFocus={() => setHover(2)}>
            <span>Giới thiệu</span>
          </NavLink>
        </nav>

        <div className="header-actions">
          {user ? <div className="header-account">
            <Link to="/my-orders" className="hello">Chào, {user.fullName}</Link>
            {user.role === 'admin' && <Link to="/admin/products">Quản trị</Link>}
            <button className="button button-outline" onClick={logout}>Đăng xuất</button>
          </div> : <Link className="button button-outline" to="/login">Đăng nhập</Link>}
          <a className="header-phone" href="tel:19000000">
            <img className="phone-icon"
              src="/images/icons/phone.svg" alt="" />
            <span className="header-phone-number">1900.0000</span>
          </a>

          <button className="button icon-button menu-button"
            aria-label="Mở menu"
            aria-haspopup="dialog"
            onClick={() => setShowMenu(true)}>
            <span className="menu-glyph" aria-hidden="true" />
          </button>
        </div>
      </header>

      {showMenu && (
        <Menu count={count}
          onClose={() => setShowMenu(false)} />
      )}
    </>
  )
}

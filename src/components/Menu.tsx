import { useAuth } from '../hooks/useAuth'
import { useEffect, useRef } from 'react'
import { NavLink, useLocation } from 'react-router'

type Props = {
  count: number
  onClose: () => void
}

export default function Menu({ count, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null)
  const location = useLocation()
  const { user, logout } = useAuth()

  useEffect(() => {
    const dialog = ref.current

    if (dialog && !dialog.open) dialog.showModal()

    return () => {
      if (dialog?.open) dialog.close()
    }
  }, [])

  return (
    <dialog className="modal dd-original-menu"
      data-view="menu"
      ref={ref}
      aria-label="Menu"
      onCancel={e => {
        e.preventDefault()
        onClose()
      }}
      onClick={e => {
        if (e.target === e.currentTarget) onClose()
      }}>

      <div className="page-panel-frame menu-frame">
        <div className="page-panel">
          <div className="panel-body">

            <header className="dialog-heading">
              <img className="menu-wheel"
                src="/images/icons/steering-wheel.svg" alt="" />
              <h2>Menu</h2>
            </header>

            <nav className="menu-links">
              <div className="menu-link-group">
                <NavLink to="/" end
                  className="button menu-link"
                  onClick={onClose}>
                  Trang chủ
                </NavLink>

                <NavLink to="/products"
                  className="button menu-link"
                  onClick={onClose}>
                  Kho xe
                </NavLink>

                <NavLink to="/search"
                  className="button menu-link"
                  onClick={onClose}>
                  Tìm kiếm
                </NavLink>

                <NavLink to="/cart" state={{ background: location }}
                  className="button menu-link"
                  onClick={onClose}>
                  Giỏ xe ({count})
                </NavLink>
              </div>

              <div className="menu-link-group">
                {user ? <>
                  <NavLink to="/my-orders" className="button menu-link" onClick={onClose}>Đơn của tôi</NavLink>
                  <NavLink to="/password" className="button menu-link" onClick={onClose}>Đổi mật khẩu</NavLink>
                  {user.role === 'admin' && <>
                    <NavLink to="/admin/products" className="button menu-link" onClick={onClose}>Quản trị sản phẩm</NavLink>
                    <NavLink to="/admin/orders" className="button menu-link" onClick={onClose}>Quản trị đơn hàng</NavLink>
                  </>}
                  <button className="button menu-link" onClick={() => { logout(); onClose() }}>Đăng xuất</button>
                </> : <>
                  <NavLink to="/login" className="button menu-link" onClick={onClose}>Đăng nhập</NavLink>
                  <NavLink to="/register" className="button menu-link" onClick={onClose}>Đăng ký</NavLink>
                </>}
              </div>
              <div className="menu-divider">
                <span className="mark"><i /><i /><i /></span>
              </div>

              <div className="menu-info-links">
                <NavLink to="/about"
                  className="button"
                  onClick={onClose}>
                  Về chúng tôi
                </NavLink>
              </div>
            </nav>

            <footer className="menu-contact">
              <address className="menu-address">
                <span className="menu-contact-label">
                  Địa chỉ tham khảo
                </span>
                <strong>28 Nguyễn Cơ Thạch</strong>
                <span>Phường An Khánh, TP. Hồ Chí Minh</span>
              </address>

              <div className="menu-hotlines">
                <a className="menu-hotline" href="tel:19000000">
                  <span className="menu-contact-label">Hotline</span>
                  <strong>1900.0000</strong>
                </a>

                <a className="menu-hotline"
                  href="mailto:hotro@shopmini.vn">
                  <span className="menu-contact-label">Email</span>
                  <span>hotro@shopmini.vn</span>
                </a>
              </div>
            </footer>
          </div>
        </div>
      </div>

      <button className="button icon-button menu-button menu-close"
        onClick={onClose} aria-label="Đóng menu">
        <span className="menu-glyph" />
      </button>
    </dialog>
  )
}

import { useEffect, useRef } from 'react'
import { Link, useLocation, useNavigate } from 'react-router'
import { useCart } from '../hooks/useCart'
import { formatPrice } from '../utils/format'

export default function CartPage() {
  const { items, total, count, changeQuantity, remove, clear } = useCart()
  const navigate = useNavigate()
  const location = useLocation()
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    dialog?.showModal()

    return () => {
      dialog?.close()
    }
  }, [])

  function close() {
    if (location.state?.background) {
      navigate(-1)
    } else {
      navigate('/', { replace: true })
    }
  }

  return (
    <dialog ref={ref}
      className="modal dd-original-menu cart-drawer"
      data-view="menu"
      aria-label="Giỏ xe"
      onCancel={e => {
        e.preventDefault()
        close()
      }}
      onClick={e => {
        if (e.target === e.currentTarget) close()
      }}>

      <div className="page-panel-frame menu-frame">
        <section className="page-panel">
          <header className="panel-toolbar">
            <div className="breadcrumbs">
              Giỏ xe ({count})
            </div>
          </header>

          <div className="panel-body cart-drawer-body">
            {items.length === 0 ? (
              <div className="cart-drawer-empty">
                <p>Giỏ hàng chưa có xe.</p>
                <button className="button button-primary"
                  onClick={close}>Tiếp tục mua sắm</button>
              </div>
            ) : items.map(({ product, quantity }) => (
              <article className="dd-cart-row" key={product.id}>
                <Link className="drawer-car"
                  to={`/products/${product.id}`}>
                  <img src={product.image} alt={product.name} />

                  <div>
                    <strong>{product.name}</strong>
                    <p>{formatPrice(product.price)}</p>
                  </div>
                </Link>

                <div className="drawer-car-bottom">
                  <div className="lab-cart-quantity">
                    <button className="button button-outline"
                      aria-label="Giảm số lượng"
                      onClick={() => changeQuantity(
                        product.id, quantity - 1
                      )}>−</button>

                    <span>{quantity}</span>

                    <button className="button button-outline"
                      aria-label="Tăng số lượng"
                      disabled={quantity >= product.stock}
                      onClick={() => changeQuantity(
                        product.id, quantity + 1
                      )}>+</button>
                  </div>

                  <strong>
                    {formatPrice(product.price * quantity)}
                  </strong>

                  <button className="button button-outline dd-remove"
                    aria-label={`Xóa ${product.name}`}
                    onClick={() => remove(product.id)}>×</button>
                </div>
              </article>
            ))}
          </div>

          {items.length > 0 && (
            <footer className="drawer-total">
              <p>Tổng tiền</p>
              <strong>{formatPrice(total)}</strong>

              <div className="drawer-actions">
                <button className="button button-outline"
                  onClick={clear}>Xóa hết</button>

                <button className="button button-primary"
                  disabled>Đặt hàng</button>
              </div>

              <small>Chỉ phục vụ bài thực hành.</small>
            </footer>
          )}
        </section>
      </div>

      <button className="button icon-button menu-button menu-close"
        onClick={close} aria-label="Đóng giỏ xe">
        <span className="menu-glyph" />
      </button>
    </dialog>
  )
}
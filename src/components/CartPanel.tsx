import type { CartItem } from '../utils/cart'
import { calcTotal } from '../utils/cart'
import { formatPrice } from '../utils/format'

type Props = {
  items: CartItem[]
  onChangeQuantity: (productId: number, quantity: number) => void
  onRemove: (productId: number) => void
  onClose: () => void
  onClear: () => void
}

export default function CartPanel({ items, onChangeQuantity, onRemove, onClose, onClear }: Props) {
  return (
    <aside className="cart-panel" aria-label="Giỏ hàng">
      <div className="cart-head">
        <h2>Giỏ hàng</h2>
        <button type="button" className="icon-btn" onClick={onClose} aria-label="Đóng giỏ hàng">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </div>
      {items.length === 0 ? (
        <div className="cart-empty">
          <p>Giỏ hàng đang trống.</p>
          <button type="button" className="btn" onClick={onClose}>Tiếp tục mua sắm</button>
        </div>
      ) : (
        <ul className="cart-list">
          {items.map(({ product, quantity }) => (
            <li key={product.id} className="cart-item">
              <img src={product.image} alt={product.name} />
              <div className="cart-item-info">
                <strong>{product.name}</strong>
                <p>{formatPrice(product.price)}</p>
                <div className="cart-actions">
                  <div className="qty">
                    <button type="button" aria-label={'Giảm số lượng ' + product.name}
                      onClick={() => onChangeQuantity(product.id, quantity - 1)}>−</button>
                    <span>{quantity}</span>
                    <button type="button" aria-label={'Tăng số lượng ' + product.name}
                      disabled={quantity >= product.stock}
                      onClick={() => onChangeQuantity(product.id, quantity + 1)}>+</button>
                  </div>
                  <button type="button" className="link-btn" onClick={() => onRemove(product.id)}>Xóa</button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
      <div className="cart-total">
        <span>Tổng cộng</span>
        <strong>{formatPrice(calcTotal(items))}</strong>
      </div>
      {items.length > 0 && <button type="button" className="clear-cart" onClick={onClear}>Xóa hết</button>}
    </aside>
  )
}

import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import type { CartItem } from '../utils/cart'
import {
  addToCart, countItems, calcTotal,
  removeFromCart, updateQuantity
} from '../utils/cart'
import { CartContext } from './cart-context'
import type { CartContextValue } from './cart-context'

const STORAGE_KEY = 'shopmini-cart-api'

function loadCart(): CartItem[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : []
  } catch {
    return []
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(loadCart)

  // Lưu giỏ hàng khi dữ liệu thay đổi.
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  }, [items])

  const value: CartContextValue = {
    items,
    count: countItems(items),
    total: calcTotal(items),

    add: (product, quantity = 1) => {
      setItems(prev => {
        const current = prev.find(
          item => item.product.id === product.id
        )?.quantity ?? 0

        const amount = Math.min(
          Math.floor(quantity), product.stock - current
        )

        return amount > 0
          ? addToCart(prev, product, amount)
          : prev
      })
    },

    changeQuantity: (id, quantity) => {
      setItems(prev => {
        const item = prev.find(p => p.product.id === id)
        if (!item) return prev
        return updateQuantity(
          prev, id, Math.min(quantity, item.product.stock)
        )
      })
    },

    remove: id => setItems(prev => removeFromCart(prev, id)),
    clear: () => setItems([])
  }

  return <CartContext value={value}>{children}</CartContext>
}

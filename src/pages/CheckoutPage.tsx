import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useNavigate } from 'react-router'
import PageFrame from '../components/PageFrame'
import { useAuth } from '../hooks/useAuth'
import { useCart } from '../hooks/useCart'
import { createOrder } from '../services/orderService'
import { getErrorMessage } from '../services/api'
import { formatPrice } from '../utils/format'

type FormData = { customerName: string; phone: string; address: string }

export default function CheckoutPage() {
  const { user } = useAuth()
  const { items, total, clear } = useCart()
  const navigate = useNavigate()
  const [form, setForm] = useState<FormData>({ customerName: user?.fullName ?? '', phone: '', address: '' })
  const [errors, setErrors] = useState<Partial<FormData>>({})
  const [submitting, setSubmitting] = useState(false)
  const [serverError, setServerError] = useState('')
  const change = (key: keyof FormData, value: string) => setForm(old => ({ ...old, [key]: value }))

  async function submit(e: FormEvent) {
    e.preventDefault()
    if (submitting) return
    const next: Partial<FormData> = {}
    if (form.customerName.trim().length < 2) next.customerName = 'Nhập họ tên'
    if (!/^0\d{9}$/.test(form.phone.trim())) next.phone = 'Số điện thoại gồm 10 số, bắt đầu bằng 0'
    if (form.address.trim().length < 5) next.address = 'Nhập địa chỉ giao hàng'
    setErrors(next)
    if (Object.keys(next).length) return
    setSubmitting(true)
    setServerError('')
    try {
      const order = await createOrder({ ...form, items: items.map(i => ({ productId: i.product.id, quantity: i.quantity })) })
      clear()
      navigate(`/orders/${order.id}`, { replace: true })
    } catch (err) { setServerError(getErrorMessage(err)) }
    finally { setSubmitting(false) }
  }
  return <PageFrame title="Đặt hàng" backTo="/cart" type="about">
    {items.length === 0 ? <div className="status">Giỏ hàng đang trống. <Link to="/products">Tiếp tục mua sắm</Link></div> :
      <div className="lab-checkout">
        <form className="lab-form" onSubmit={submit} noValidate>
          <h2>Thông tin giao hàng</h2>
          <label>Họ tên<input value={form.customerName} onChange={e => change('customerName', e.target.value)} />{errors.customerName && <small className="error">{errors.customerName}</small>}</label>
          <label>Số điện thoại<input type="tel" value={form.phone} onChange={e => change('phone', e.target.value)} />{errors.phone && <small className="error">{errors.phone}</small>}</label>
          <label>Địa chỉ<textarea rows={3} value={form.address} onChange={e => change('address', e.target.value)} />{errors.address && <small className="error">{errors.address}</small>}</label>
          {serverError && <p className="error" role="alert">{serverError}</p>}
          <button type="submit" className="button button-primary" disabled={submitting}>{submitting ? 'Đang gửi...' : 'Đặt hàng · ' + formatPrice(total)}</button>
          <small>Đơn hàng thực hành, không thanh toán thật.</small>
        </form>
        <aside className="lab-summary"><h2>Đơn hàng</h2>{items.map(i => <p key={i.product.id}>{i.product.name} × {i.quantity}<strong>{formatPrice(i.product.price * i.quantity)}</strong></p>)}
          <p>Tổng cộng <strong>{formatPrice(total)}</strong></p>
        </aside>
      </div>}
  </PageFrame>
}

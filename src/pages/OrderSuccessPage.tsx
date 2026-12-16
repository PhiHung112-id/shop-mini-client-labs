import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import PageFrame from '../components/PageFrame'
import { getOrderById } from '../services/orderService'
import { getErrorMessage } from '../services/api'
import { formatPrice } from '../utils/format'
import type { Order } from '../types/api'

export default function OrderSuccessPage() {
  const { id } = useParams()
  return <OrderDetail key={id} id={Number(id)} />
}
function OrderDetail({ id }: { id: number }) {
  const [order, setOrder] = useState<Order | null>(null)
  const [error, setError] = useState('')
  useEffect(() => {
    let active = true
    getOrderById(id).then(v => { if (active) setOrder(v) })
      .catch(err => { if (active) setError(getErrorMessage(err)) })
    return () => { active = false }
  }, [id])
  return <PageFrame title="Chi tiết đơn hàng" type="about">
    {error ? <p className="status error">{error}</p> : !order ? <p className="status">Đang tải đơn hàng...</p> :
      <section className="lab-summary">
        <h1>Đặt hàng thành công</h1>
        <p>Mã đơn: #{order.id} · {order.status}</p>
        <p>Người nhận: {order.customerName}</p>
        <p>Số điện thoại: {order.phone}</p><p>Địa chỉ: {order.address}</p>
        <div className="lab-table-wrap"><table className="lab-table">
          <thead><tr><th>Sản phẩm</th><th>Số lượng</th><th>Đơn giá</th><th>Thành tiền</th></tr></thead>
          <tbody>{order.items.map(i => <tr key={i.productId}><td>{i.name}</td><td>{i.quantity}</td><td>{formatPrice(i.unitPrice)}</td><td>{formatPrice(i.unitPrice * i.quantity)}</td></tr>)}</tbody>
        </table></div>
        <p>Tổng cộng <strong>{formatPrice(order.total)}</strong></p>
        <Link className="button button-primary" to="/products">Tiếp tục mua sắm</Link>
      </section>}
  </PageFrame>
}

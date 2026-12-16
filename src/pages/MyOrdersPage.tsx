import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import PageFrame from '../components/PageFrame'
import { getMyOrders } from '../services/orderService'
import type { OrderSummary } from '../services/orderService'
import { getErrorMessage } from '../services/api'
import { formatPrice } from '../utils/format'
export default function MyOrdersPage() {
  const [orders, setOrders] = useState<OrderSummary[] | null>(null)
  const [error, setError] = useState('')
  useEffect(() => {
    let active = true
    getMyOrders().then(v => { if (active) setOrders(v) }).catch(err => { if (active) setError(getErrorMessage(err)) })
    return () => { active = false }
  }, [])
  return <PageFrame title="Đơn của tôi" type="about">
    {error ? <p className="error">{error}</p> : !orders ? <p>Đang tải...</p> : !orders.length ? <p>Bạn chưa có đơn hàng nào.</p> :
      <div className="lab-table-wrap"><table className="lab-table"><thead><tr><th>Mã đơn</th><th>Ngày đặt</th><th>Tổng tiền</th><th>Trạng thái</th></tr></thead>
        <tbody>{orders.map(o => <tr key={o.id}><td><Link to={`/orders/${o.id}`}>#{o.id}</Link></td><td>{new Date(o.createdAt).toLocaleString('vi-VN')}</td><td>{formatPrice(o.total)}</td><td>{o.status}</td></tr>)}</tbody>
      </table></div>}
  </PageFrame>
}

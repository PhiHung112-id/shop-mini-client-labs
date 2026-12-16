import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import PageFrame from '../../components/PageFrame'
import { getOrders, updateOrderStatus } from '../../services/orderService'
import type { OrderSummary } from '../../services/orderService'
import { getErrorMessage } from '../../services/api'
import { formatPrice } from '../../utils/format'

const statuses = ['pending', 'confirmed', 'shipping', 'done', 'cancelled']
const next: Record<string, string[]> = { pending: ['confirmed', 'cancelled'], confirmed: ['shipping', 'cancelled'],
  shipping: ['done', 'cancelled'], done: [], cancelled: [] }

export default function AdminOrdersPage() {
  const [status, setStatus] = useState('')
  const [orders, setOrders] = useState<OrderSummary[] | null>(null)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [reload, setReload] = useState(0)
  const [busy, setBusy] = useState(false)
  useEffect(() => {
    let active = true
    getOrders(status).then(v => { if (active) setOrders(v) }).catch(err => { if (active) setError(getErrorMessage(err)) })
    return () => { active = false }
  }, [status, reload])
  async function change(id: number, value: string) {
    setBusy(true); setError(''); setMessage('')
    try { await updateOrderStatus(id, value); setMessage('Đã cập nhật đơn'); setReload(v => v + 1) }
    catch (err) { setError(getErrorMessage(err)) }
    finally { setBusy(false) }
  }
  return <PageFrame title="Quản trị đơn hàng" type="about">
    <div className="lab-form"><label>Lọc trạng thái<select value={status} onChange={e => setStatus(e.target.value)}>
      <option value="">Tất cả</option>{statuses.map(v => <option key={v}>{v}</option>)}
    </select></label></div>
    {error && <p className="error">{error}</p>}{message && <p role="status">{message}</p>}
    {!orders ? <p>Đang tải...</p> : !orders.length ? <p>Không có đơn hàng.</p> :
      <div className="lab-table-wrap"><table className="lab-table">
        <thead><tr><th>Mã đơn</th><th>Khách hàng</th><th>Tổng tiền</th><th>Trạng thái</th><th>Thao tác</th></tr></thead>
        <tbody>{orders.map(o => <tr key={o.id}><td><Link to={`/orders/${o.id}`}>#{o.id}</Link></td><td>{o.customerName}</td><td>{formatPrice(o.total)}</td><td>{o.status}</td>
          <td><div className="lab-actions">{(next[o.status] ?? []).map(v => <button key={v} className="button button-outline" disabled={busy}
            onClick={() => { if (v !== 'cancelled' || confirm('Hủy đơn và hoàn tồn kho?')) void change(o.id, v) }}>{v}</button>)}</div></td></tr>)}</tbody>
      </table></div>}
  </PageFrame>
}

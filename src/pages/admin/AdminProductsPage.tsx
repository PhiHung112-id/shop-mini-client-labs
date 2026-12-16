import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import PageFrame from '../../components/PageFrame'
import Pagination from '../../components/Pagination'
import { getProducts, getCategories, createProduct, updateProduct, deleteProduct } from '../../services/productService'
import type { ProductInput } from '../../services/productService'
import type { Product } from '../../data/products'
import type { Category, ProductPage } from '../../types/api'
import { getErrorMessage } from '../../services/api'
import { formatPrice } from '../../utils/format'

const EMPTY: ProductInput = { name: '', price: 0, stock: 0, categoryId: 0, image: '', description: '' }

export default function AdminProductsPage() {
  const [form, setForm] = useState<ProductInput>(EMPTY)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [data, setData] = useState<ProductPage | null>(null)
  const [categories, setCategories] = useState<Category[]>([])
  const [page, setPage] = useState(1)
  const [reload, setReload] = useState(0)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)
  useEffect(() => {
    let active = true
    getCategories().then(v => { if (active) setCategories(v) }).catch(err => { if (active) setError(getErrorMessage(err)) })
    return () => { active = false }
  }, [])
  useEffect(() => {
    let active = true
    getProducts({ page, limit: 12 }).then(v => {
      if (!active) return
      if (page > v.totalPages) setPage(v.totalPages)
      else setData(v)
    }).catch(err => { if (active) setError(getErrorMessage(err)) })
    return () => { active = false }
  }, [page, reload])

  function change<K extends keyof ProductInput>(key: K, value: ProductInput[K]) {
    setForm(old => ({ ...old, [key]: value }))
  }
  function reset() { setEditingId(null); setForm(EMPTY) }
  function edit(p: Product) {
    setEditingId(p.id)
    setForm({ name: p.name, price: p.price, stock: p.stock, categoryId: p.categoryId ?? 0,
      image: p.image === '/images/placeholder.svg' ? '' : p.image, description: p.description ?? '' })
  }
  async function submit(e: FormEvent) {
    e.preventDefault(); setBusy(true); setError(''); setMessage('')
    try {
      if (editingId) await updateProduct(editingId, form)
      else await createProduct(form)
      setMessage(editingId ? 'Đã cập nhật xe' : 'Đã thêm xe')
      reset(); setReload(v => v + 1)
    } catch (err) { setError(getErrorMessage(err)) }
    finally { setBusy(false) }
  }
  async function remove(p: Product) {
    if (!confirm(`Xóa "${p.name}"?`)) return
    setBusy(true); setError(''); setMessage('')
    try { await deleteProduct(p.id); setMessage('Đã xóa xe'); setReload(v => v + 1) }
    catch (err) { setError(getErrorMessage(err)) }
    finally { setBusy(false) }
  }
  return <PageFrame title="Quản trị sản phẩm" type="about">
    <form className="lab-form admin-form" onSubmit={submit} noValidate>
      <h2>{editingId ? 'Sửa xe #' + editingId : 'Thêm xe'}</h2>
      <label>Tên xe<input value={form.name} onChange={e => change('name', e.target.value)} /></label>
      <label>Giá bán<input type="number" min={0} value={form.price} onChange={e => change('price', Number(e.target.value))} /></label>
      <label>Tồn kho<input type="number" min={0} value={form.stock} onChange={e => change('stock', Number(e.target.value))} /></label>
      <label>Hãng xe<select value={form.categoryId} onChange={e => change('categoryId', Number(e.target.value))}>
        <option value={0}>Chọn hãng</option>{categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
      </select></label>
      <label>Đường dẫn ảnh<input value={form.image} onChange={e => change('image', e.target.value)} /></label>
      <label>Mô tả<textarea value={form.description} onChange={e => change('description', e.target.value)} /></label>
      <div className="lab-actions"><button className="button button-primary" disabled={busy}>{editingId ? 'Lưu sửa' : 'Thêm xe'}</button>
        <button className="button button-outline" type="button" onClick={reset}>Đặt lại</button></div>
    </form>
    {error && <p className="error" role="alert">{error}</p>}{message && <p role="status">{message}</p>}
    {!data ? <p>Đang tải...</p> : !data.items.length ? <p>Kho xe đang trống.</p> :
      <><div className="lab-table-wrap"><table className="lab-table">
        <thead><tr><th>ID</th><th>Tên xe</th><th>Giá</th><th>Tồn kho</th><th>Thao tác</th></tr></thead>
        <tbody>{data.items.map(p => <tr key={p.id}><td>{p.id}</td><td>{p.name}</td><td>{formatPrice(p.price)}</td><td>{p.stock}</td>
          <td><div className="lab-actions"><button className="button button-outline" disabled={busy} onClick={() => edit(p)}>Sửa</button><button className="button button-outline" disabled={busy} onClick={() => void remove(p)}>Xóa</button></div></td></tr>)}</tbody>
      </table></div><Pagination page={data.page} totalPages={data.totalPages} onChange={setPage} /></>}
  </PageFrame>
}

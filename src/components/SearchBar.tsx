import { useState } from 'react'
import type { Category, ProductSort } from '../types/api'

type Props = {
  keyword: string; categoryId: string; categories: Category[]; sort: ProductSort
  price: string; stock: boolean; onChange: (key: string, value: string) => void
  onReset: () => void
}
const sorts: [ProductSort, string][] = [
  ['newest', 'Mới nhất'], ['price_asc', 'Giá thấp đến cao'], ['price_desc', 'Giá cao đến thấp']
]

export default function SearchBar(p: Props) {
  const [panel, setPanel] = useState('')
  const toggle = (name: string) => setPanel(old => old === name ? '' : name)
  return <div className="catalog-controls">
    <div className="catalog-toolbar">
      <label className="search-field">
        <span className="search-icon" />
        <input type="search" aria-label="Tìm xe" placeholder="Tìm xe" value={p.keyword}
          onChange={e => p.onChange('keyword', e.target.value)} />
      </label>
      <button className="button catalog-panel-toggle" aria-expanded={panel === 'filter'} onClick={() => toggle('filter')}>
        <span className="catalog-field-icon" data-icon="more" /> Bộ lọc
      </button>
      <button className="button catalog-panel-toggle" aria-expanded={panel === 'sort'} onClick={() => toggle('sort')}>
        <span className="catalog-field-icon" data-icon="order" /> Sắp xếp
      </button>
    </div>
    <div className="catalog-controls-panel lab-filter-panel" inert={panel !== 'filter'}>
      <label className="filter-select">Hãng xe
        <select value={p.categoryId} onChange={e => p.onChange('categoryId', e.target.value)}>
          <option value="">Tất cả</option>
          {p.categories.map(c => <option value={c.id} key={c.id}>{c.name}</option>)}
        </select>
      </label>
      <label className="filter-select">Mức giá
        <select value={p.price} onChange={e => p.onChange('price', e.target.value)}>
          <option value="">Tất cả</option><option value="1">Dưới 1 tỷ</option>
          <option value="3">1–3 tỷ</option><option value="5">3–5 tỷ</option><option value="above">Từ 5 tỷ</option>
        </select>
      </label>
      <label className="stock-choice"><input type="checkbox" checked={p.stock}
        onChange={e => p.onChange('stock', e.target.checked ? '1' : '')} /> Chỉ hiện xe còn hàng</label>
      <div className="filter-actions">
        <button className="button button-outline" onClick={p.onReset}>Đặt lại</button>
        <button className="button button-primary" onClick={() => setPanel('')}>Áp dụng</button>
      </div>
    </div>
    <div className="catalog-controls-panel lab-sort-panel" inert={panel !== 'sort'}>
      {sorts.map(([value, title]) => <button key={value} className="catalog-choice"
        aria-pressed={p.sort === value} onClick={() => { p.onChange('sort', value); setPanel('') }}>{title}</button>)}
    </div>
  </div>
}

import { useState } from 'react'
import type { Product } from '../data/products'

export type CatalogSort = '' | 'asc' | 'desc' | 'odo' | 'power' | 'year'

type Props = {
  products: Product[]
  keyword: string
  category: string
  categories: string[]
  filters: Record<string, string>
  sort: CatalogSort
  inStockOnly: boolean
  onKeywordChange: (value: string) => void
  onCategoryChange: (value: string) => void
  onFilterChange: (key: string, value: string) => void
  onSortChange: (value: CatalogSort) => void
  onInStockChange: (value: boolean) => void
  onReset: () => void
}

export default function SearchBar(props: Props) {
  const [panel, setPanel] = useState('')

  function toggle(name: string) {
    setPanel(panel === name ? '' : name)
  }

  function unique(values: string[]) {
    return [...new Set(values.filter(Boolean))]
  }

  const fields = [
    {
      key: 'model', label: 'Mẫu xe',
      options: unique(props.products.map(p => p.name))
    },
    {
      key: 'price', label: 'Mức giá',
      options: ['Dưới 1 tỷ', '1–3 tỷ', '3–5 tỷ', 'Từ 5 tỷ']
    },
    {
      key: 'year', label: 'Đời xe',
      options: unique(props.products.map(p => String(p.year || '')))
        .sort().reverse()
    },
    {
      key: 'odo', label: 'Số km',
      options: [
        'Dưới 10.000 km',
        '10.000–30.000 km',
        'Từ 30.000 km'
      ]
    },
    {
      key: 'type', label: 'Dáng xe',
      options: unique(props.products.map(p =>
        p.specs?.['Dáng xe'] || ''))
    },
    {
      key: 'fuel', label: 'Nhiên liệu',
      options: unique(props.products.map(p => p.fuel || ''))
    }
  ]

  const sorts: [CatalogSort, string][] = [
    ['', 'Mặc định'],
    ['asc', 'Giá thấp đến cao'],
    ['desc', 'Giá cao đến thấp'],
    ['odo', 'Số km thấp nhất'],
    ['power', 'Công suất cao nhất'],
    ['year', 'Đời mới nhất']
  ]

  return (
    <div className="catalog-controls">
      <div className="catalog-toolbar">
        <label className="search-field">
          <span className="search-icon" />
          <input type="search"
            placeholder="Tìm xe"
            aria-label="Tìm xe"
            value={props.keyword}
            onChange={e => props.onKeywordChange(e.target.value)} />
        </label>

        <button className="button catalog-panel-toggle"
          aria-expanded={panel === 'filter'}
          onClick={() => toggle('filter')}>
          <span className="catalog-field-icon" data-icon="more" />
          Bộ lọc
        </button>

        <button className="button catalog-panel-toggle"
          aria-expanded={panel === 'sort'}
          onClick={() => toggle('sort')}>
          <span className="catalog-field-icon" data-icon="order" />
          Sắp xếp
        </button>
      </div>

      <div className="catalog-controls-panel lab-filter-panel"
        inert={panel !== 'filter'}>

        {fields.map(field => (
          <label className="filter-select" key={field.key}>
            <span className="catalog-filter-label">
              {field.label}
            </span>

            <select value={props.filters[field.key] || ''}
              onChange={e => props.onFilterChange(
                field.key, e.target.value
              )}>
              <option value="">Tất cả</option>
              {field.options.map(value => (
                <option key={value}>{value}</option>
              ))}
            </select>
          </label>
        ))}

        <label className="filter-select">
          <span className="catalog-filter-label">Hãng xe</span>
          <select value={props.category}
            onChange={e => props.onCategoryChange(e.target.value)}>
            <option value="">Tất cả</option>
            {props.categories.map(name => (
              <option key={name}>{name}</option>
            ))}
          </select>
        </label>

        <label className="stock-choice">
          <input type="checkbox"
            checked={props.inStockOnly}
            onChange={e => props.onInStockChange(e.target.checked)} />
          Chỉ hiện xe còn hàng
        </label>

        <div className="filter-actions">
          <button className="button button-outline"
            onClick={props.onReset}>Đặt lại</button>

          <button className="button button-primary"
            onClick={() => setPanel('')}>Áp dụng</button>
        </div>
      </div>

      <div className="catalog-controls-panel lab-sort-panel"
        inert={panel !== 'sort'}>

        {sorts.map(([value, title]) => (
          <button className="catalog-choice"
            key={value}
            aria-pressed={props.sort === value}
            onClick={() => {
              props.onSortChange(value)
              setPanel('')
            }}>
            {title}
          </button>
        ))}
      </div>
    </div>
  )
}
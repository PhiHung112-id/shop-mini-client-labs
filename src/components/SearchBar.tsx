import type { SortOrder } from '../utils/product'

type Props = {
  keyword: string
  category: string
  sort: SortOrder | ''
  categories: string[]
  inStockOnly: boolean
  onKeywordChange: (value: string) => void
  onCategoryChange: (value: string) => void
  onSortChange: (value: SortOrder | '') => void
  onInStockChange: (value: boolean) => void
}

export default function SearchBar(props: Props) {
  return (
    <form className="search-bar" role="search" aria-label="Tìm kiếm xe"
      onSubmit={event => {
        event.preventDefault()
        document.getElementById('products')?.scrollIntoView({ block: 'start' })
      }}>
      <div className="hero-search-row">
        <div className="search-field">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <circle cx="10.5" cy="10.5" r="6.5" />
            <path d="m16 16 5 5" strokeLinecap="round" />
          </svg>
          <input
            type="search"
            aria-label="Tên xe"
            placeholder="Nhập tên xe cần tìm..."
            value={props.keyword}
            onChange={event => props.onKeywordChange(event.target.value)}
          />
        </div>
        <button className="hero-search-button" type="submit"><span>Tìm xe</span></button>
      </div>
      <select aria-label="Hãng xe" value={props.category}
        onChange={event => props.onCategoryChange(event.target.value)}>
        <option value="">Tất cả hãng xe</option>
        {props.categories.map(brand => (
          <option key={brand} value={brand}>{brand}</option>
        ))}
      </select>
      <select aria-label="Sắp xếp giá" value={props.sort}
        onChange={event => props.onSortChange(event.target.value as SortOrder | '')}>
        <option value="">Sắp xếp mặc định</option>
        <option value="asc">Giá tăng dần</option>
        <option value="desc">Giá giảm dần</option>
      </select>
      <label className="stock-filter">
        <input type="checkbox" checked={props.inStockOnly}
          onChange={event => props.onInStockChange(event.target.checked)} />
        Chỉ hiện xe còn hàng
      </label>
    </form>
  )
}

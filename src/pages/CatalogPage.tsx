import { useEffect, useState } from 'react'
import { useNavigate, useParams, useSearchParams } from 'react-router'
import PageFrame from '../components/PageFrame'
import CatalogList from '../components/CatalogList'
import SearchBar from '../components/SearchBar'
import type { CatalogSort } from '../components/SearchBar'
import WheelLoader from '../components/WheelLoader'
import type { Product } from '../data/products'
import { filterProducts, getCategories } from '../utils/product'
import { getProducts } from '../services/productService'

function matchPrice(price: number, range: string) {
  if (range === 'Dưới 1 tỷ') return price < 1e9
  if (range === '1–3 tỷ') return price >= 1e9 && price < 3e9
  if (range === '3–5 tỷ') return price >= 3e9 && price < 5e9
  if (range === 'Từ 5 tỷ') return price >= 5e9
  return true
}

function matchOdo(odo: number | undefined, range: string) {
  if (!range) return true
  if (odo === undefined) return false
  if (range === 'Dưới 10.000 km') return odo < 10000
  if (range === '10.000–30.000 km') {
    return odo >= 10000 && odo < 30000
  }
  return odo >= 30000
}

function getPower(product: Product) {
  const text = product.specs?.['Công suất'] || ''
  const ps = text.match(/([\d.,]+)\s*PS/i)
  const kw = text.match(/([\d.,]+)\s*kW/i)

  if (ps) return Number(ps[1].replace(',', '.'))
  if (kw) return Number(kw[1].replace(',', '.')) * 1.35962
  return 0
}

export default function CatalogPage({ search = false }: {
  search?: boolean
}) {
  const navigate = useNavigate()
  const { name } = useParams()
  const [params, setParams] = useSearchParams()

  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [category, setCategory] = useState('')
  const [sort, setSort] = useState<CatalogSort>('')
  const [filters, setFilters] = useState<Record<string, string>>({})
  const [inStockOnly, setInStockOnly] = useState(false)

  useEffect(() => {
    getProducts()
      .then(setProducts)
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  const keyword = params.get('q') || ''
  const selected = name || category

  const base = filterProducts(products, {
    keyword,
    category: selected || undefined,
    sort: sort === 'asc' || sort === 'desc' ? sort : undefined
  })

  // Loc cac thong tin xe tu du lieu JSON.
  const visible = base.filter(p =>
    (!inStockOnly || p.stock > 0) &&
    (!filters.model || p.name === filters.model) &&
    (!filters.year || String(p.year) === filters.year) &&
    (!filters.type || p.specs?.['Dáng xe'] === filters.type) &&
    (!filters.fuel || p.fuel === filters.fuel) &&
    matchPrice(p.price, filters.price) &&
    matchOdo(p.odo, filters.odo)
  )

  if (sort === 'year') {
    visible.sort((a, b) => (b.year || 0) - (a.year || 0))
  }

  if (sort === 'odo') {
    visible.sort((a, b) =>
      (a.odo ?? Infinity) - (b.odo ?? Infinity))
  }

  if (sort === 'power') {
    visible.sort((a, b) => getPower(b) - getPower(a))
  }

  function changeCategory(value: string) {
    if (name) {
      navigate(value
        ? `/category/${encodeURIComponent(value)}`
        : '/products')
    } else {
      setCategory(value)
    }
  }

  function reset() {
    setFilters({})
    setInStockOnly(false)
    setSort('')
    setParams({}, { replace: true })
    setCategory('')
  }

  return (
    <PageFrame title={name || (search ? 'Tìm kiếm' : 'Tất cả xe')}>
      {loading ? <WheelLoader />
        : error ? <p className="status error">{error}</p>
        : <div className="inventory">
          <div className="filters">
            <SearchBar
              products={products}
              keyword={keyword}
              category={selected}
              categories={getCategories(products)}
              sort={sort}
              filters={filters}
              inStockOnly={inStockOnly}
              onKeywordChange={value => setParams(
                value ? { q: value } : {}, { replace: true }
              )}
              onCategoryChange={changeCategory}
              onFilterChange={(key, value) =>
                setFilters(old => ({ ...old, [key]: value }))}
              onSortChange={setSort}
              onInStockChange={setInStockOnly}
              onReset={reset}
            />
          </div>

          <div id="catalog-results">
            <p className="dd-result-count">
              {visible.length} xe phù hợp
            </p>

            <CatalogList
              key={JSON.stringify([
                keyword, selected, sort, filters, inStockOnly
              ])}
              products={visible} />
          </div>
        </div>}
    </PageFrame>
  )
}
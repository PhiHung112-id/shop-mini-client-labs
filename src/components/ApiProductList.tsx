import { useEffect, useState, useSyncExternalStore } from 'react'
import { useNavigate, useParams, useSearchParams } from 'react-router'
import type { Category, ProductPage, ProductQuery, ProductSort } from '../types/api'
import { getCategories, getProducts } from '../services/productService'
import { getErrorMessage } from '../services/api'
import SearchBar from './SearchBar'
import CatalogList from './CatalogList'
import WheelLoader from './WheelLoader'

function subscribe(callback: () => void) {
  window.addEventListener('resize', callback)
  return () => window.removeEventListener('resize', callback)
}

function getPageSize() {
  return window.innerWidth > 767 ? 3 : 1
}

export default function ApiProductList() {
  const limit = useSyncExternalStore(subscribe, getPageSize, () => 3)
  const [params, setParams] = useSearchParams()
  const { name } = useParams()
  const navigate = useNavigate()
  const [categories, setCategories] = useState<Category[]>([])
  const [categoryError, setCategoryError] = useState('')
  const [categoryReady, setCategoryReady] = useState(false)
  const [data, setData] = useState<ProductPage | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const keyword = params.get('keyword') ?? params.get('q') ?? ''
  const rawSort = params.get('sort')
  const sort: ProductSort = rawSort === 'price_asc' || rawSort === 'price_desc' ? rawSort : 'newest'
  const page = Math.max(1, Math.floor(Number(params.get('page')) || 1))
  const categoryId = name ? String(categories.find(c => c.name === name)?.id ?? '') : params.get('categoryId') ?? ''
  const price = params.get('price') ?? ''
  const stock = params.get('stock') === '1'

  useEffect(() => {
    let active = true
    getCategories().then(v => { if (active) setCategories(v) })
      .catch(err => { if (active) setCategoryError(getErrorMessage(err)) })
      .finally(() => { if (active) setCategoryReady(true) })
    return () => { active = false }
  }, [])

  useEffect(() => {
    if (name && !categoryReady) return
    if (name && !categoryId) return
    const controller = new AbortController()
    const timer = setTimeout(() => {
      setLoading(true)
      setError('')
      const query: ProductQuery = {
        keyword: keyword || undefined, categoryId: categoryId ? Number(categoryId) : undefined,
        sort, page, limit, minStock: stock ? 1 : undefined
      }
      if (price === '1') query.maxPrice = 999999999
      if (price === '3') { query.minPrice = 1e9; query.maxPrice = 2999999999 }
      if (price === '5') { query.minPrice = 3e9; query.maxPrice = 4999999999 }
      if (price === 'above') query.minPrice = 5e9
      getProducts(query, controller.signal)
        .then(v => { if (!controller.signal.aborted) setData(v) })
        .catch(err => { if (!controller.signal.aborted) { setError(getErrorMessage(err)); setData(null) } })
        .finally(() => { if (!controller.signal.aborted) setLoading(false) })
    }, 400)
    return () => { clearTimeout(timer); controller.abort() }
  }, [keyword, categoryId, sort, page, price, stock, name, categoryReady, limit])

  useEffect(() => {
    if (!data || loading || data.page !== page || page <= data.totalPages) return
    const next = new URLSearchParams(params)
    next.set('page', String(data.totalPages))
    setParams(next, { replace: true })
  }, [data, loading, page, params, setParams])

  function change(key: string, value: string) {
    const next = new URLSearchParams(params)
    if (key === 'keyword') next.delete('q')
    if (value) next.set(key, value)
    else next.delete(key)
    if (key !== 'page') next.set('page', '1')
    if (name && key === 'categoryId') navigate('/products?' + next.toString())
    else setParams(next, { replace: true })
  }

  function reset() {
    if (name) navigate('/products')
    else setParams({}, { replace: true })
  }

  return <div className="inventory api-inventory">
    <SearchBar keyword={keyword} categoryId={categoryId} categories={categories}
      sort={sort} price={price} stock={stock} onChange={change} onReset={reset} />
    {categoryError && <p className="error" role="alert">{categoryError}</p>}
    {name && categoryReady && !categoryId ? <p className="status">Không tìm thấy hãng xe.</p>
      : error ? <p className="status error" role="alert">{error}</p>
      : loading && !data ? <WheelLoader />
      : data && <div className={loading ? 'loading-fade' : ''} aria-busy={loading}>
        <p className="dd-result-count">{data.total} xe phù hợp</p>
        {data.items.length === 0 ? <p className="catalog-empty">Không tìm thấy xe phù hợp.</p>
          : <CatalogList key={JSON.stringify(data.items.map(p => p.id))} products={data.items}
              page={data.page} totalPages={data.totalPages} columns={limit}
              onPageChange={v => change('page', String(v))} />}
      </div>}
  </div>
}

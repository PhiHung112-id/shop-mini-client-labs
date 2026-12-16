import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router'
import Banner from '../components/Banner'
import CategoryList from '../components/CategoryList'
import ProductList from '../components/ProductList'
import WheelLoader from '../components/WheelLoader'
import { getCategories, getProducts } from '../services/productService'
import type { Product } from '../data/products'
import type { Category } from '../types/api'
import { getErrorMessage } from '../services/api'

export default function HomePage() {
  const navigate = useNavigate()
  const [categories, setCategories] = useState<Category[]>([])
  const [groups, setGroups] = useState<Product[][]>([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    let active = true
    async function load() {
      try {
        const cats = await getCategories()
        if (!active) return
        setCategories(cats)
        const porsche = cats.find(c => c.name === 'Porsche')
        const results = await Promise.all([
          getProducts({ sort: 'newest', limit: 9 }),
          getProducts({ maxPrice: 999999999, sort: 'price_asc', limit: 9 }),
          porsche ? getProducts({ categoryId: porsche.id, limit: 9 }) : Promise.resolve({ items: [] }),
          getProducts({ minStock: 1, maxStock: 5, limit: 9 })
        ])
        if (active) setGroups(results.map(v => v.items))
      } catch (err) { if (active) setError(getErrorMessage(err)) }
      finally { if (active) setLoading(false) }
    }
    void load()
    return () => { active = false }
  }, [])
  return <>
    <div className="home is-overview original-home">
      <Banner />
      {categories.length > 0 && <CategoryList categories={categories.map(c => c.name)} selected=""
        onSelect={name => navigate('/category/' + encodeURIComponent(name))} />}
    </div>
    <div className="home-product-groups">
      {loading ? <WheelLoader /> : error ? <p className="container status error">{error}</p>
        : groups.map((items, i) => <ProductList key={i}
            title={['Sản phẩm nổi bật', 'Xe dưới 1 tỷ đồng', 'Xe Porsche', 'Sản phẩm sắp hết hàng'][i]}
            items={items} />)}
    </div>
  </>
}

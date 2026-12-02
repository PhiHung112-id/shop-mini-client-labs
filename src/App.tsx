import { useState } from 'react'
import Header from './components/Header'
import Banner from './components/Banner'
import CategoryList from './components/CategoryList'
import SearchBar from './components/SearchBar'
import ProductList from './components/ProductList'
import CartPanel from './components/CartPanel'
import Footer from './components/Footer'
import { products } from './data/products'
import type { Product } from './data/products'
import { filterProducts, getCategories } from './utils/product'
import type { SortOrder } from './utils/product'
import { addToCart, countItems, removeFromCart, updateQuantity } from './utils/cart'
import type { CartItem } from './utils/cart'
import './App.css'

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([])
  const [keyword, setKeyword] = useState('')
  const [category, setCategory] = useState('')
  const [sort, setSort] = useState<SortOrder | ''>('')
  const [showCart, setShowCart] = useState(false)
  const [inStockOnly, setInStockOnly] = useState(false)

  const filteredProducts = filterProducts(products, {
    keyword,
    category: category || undefined,
    sort: sort || undefined
  })
  const visibleProducts = inStockOnly ? filteredProducts.filter(product => product.stock > 0) : filteredProducts
  const hasFilter = Boolean(keyword.trim() || category || sort || inStockOnly)
  const filterKey = JSON.stringify([keyword, category, sort, inStockOnly])
  const cheapProducts = filterProducts(visibleProducts, { maxPrice: 1000000000, sort: sort || 'asc' })
  const porscheProducts = filterProducts(visibleProducts, { category: 'Porsche' })
  const lowStock = visibleProducts.filter(product => product.stock >= 1 && product.stock <= 5)

  function handleAdd(product: Product) {
    if (product.stock <= 0) return
    // Kiểm tra tồn kho khi thêm từ danh sách xe.
    setCart(prev => {
      const quantity = prev.find(item => item.product.id === product.id)?.quantity ?? 0
      return quantity < product.stock ? addToCart(prev, product) : prev
    })
    setShowCart(true)
  }

  function handleChangeQuantity(productId: number, quantity: number) {
    setCart(prev => {
      const item = prev.find(item => item.product.id === productId)
      return item ? updateQuantity(prev, productId, Math.min(quantity, item.product.stock)) : prev
    })
  }

  function handleRemove(productId: number) {
    setCart(prev => removeFromCart(prev, productId))
  }

  return (
    <div id="top">
      <Header cartCount={countItems(cart)} onCartClick={() => setShowCart(prev => !prev)} />
      <main>
        <div className="showroom-hero">
          <Banner>
            <SearchBar keyword={keyword} category={category} sort={sort}
              categories={getCategories(products)} onKeywordChange={setKeyword}
              onCategoryChange={setCategory} onSortChange={setSort}
              inStockOnly={inStockOnly} onInStockChange={setInStockOnly} />
          </Banner>
          <CategoryList selected={category} onSelect={brand => setCategory(current => current === brand ? '' : brand)} />
        </div>
        <ProductList key={'all' + filterKey} id="products"
          title={hasFilter ? 'Kết quả tìm kiếm' : 'Sản phẩm nổi bật'} items={visibleProducts} onAdd={handleAdd} />
        <ProductList key={'cheap' + filterKey} title="Xe dưới 1 tỷ đồng" items={cheapProducts} onAdd={handleAdd} />
        <ProductList key={'porsche' + filterKey} title="Xe Porsche" items={porscheProducts} onAdd={handleAdd} />
        <ProductList key={'stock' + filterKey} title="Sản phẩm sắp hết hàng" items={lowStock} onAdd={handleAdd} />
      </main>
      {showCart && <CartPanel items={cart} onChangeQuantity={handleChangeQuantity}
        onRemove={handleRemove} onClear={() => setCart([])} onClose={() => setShowCart(false)} />}
      <Footer />
    </div>
  )
}

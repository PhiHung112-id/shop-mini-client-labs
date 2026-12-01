import Header from './components/Header'
import Banner from './components/Banner'
import CategoryList from './components/CategoryList'
import ProductList from './components/ProductList'
import Footer from './components/Footer'
import { products } from './data/products'
import { filterProducts } from './utils/product'
import './App.css'

export default function App() {
  const cheapProducts = filterProducts(products, { maxPrice: 1000000000, sort: 'asc' })
  const porscheProducts = filterProducts(products, { category: 'Porsche' })
  const lowStock = products.filter(product => product.stock >= 1 && product.stock <= 5)
  return <div id="top" style={{display:'flex', flexDirection:'column', minHeight:'100vh'}}>
    <Header />
    <main>
      <Banner />
      <CategoryList />
      <ProductList id="products" title="Sản phẩm nổi bật" items={products} />
      <ProductList title="Xe dưới 1 tỷ đồng" items={cheapProducts} />
      <ProductList title="Xe Porsche" items={porscheProducts} />
      <ProductList title="Sản phẩm sắp hết hàng" items={lowStock} />
    </main>
    <Footer />
  </div>
}

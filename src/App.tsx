import Header from './components/Header'
import Banner from './components/Banner'
import CategoryList from './components/CategoryList'
import ProductList from './components/ProductList'
import Footer from './components/Footer'
import { products } from './data/products'
import './App.css'

export default function App() {

  return <div id="top" style={{display:'flex', flexDirection:'column', minHeight:'100vh'}}>
    <Header />
    <main>
      <Banner />
      <CategoryList />
      <ProductList id="products" title="Sản phẩm nổi bật" items={products} />

    </main>
    <Footer />
  </div>
}

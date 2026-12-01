import { products } from '../src/data/products.ts'
import { addToCart, updateQuantity, removeFromCart, countItems, calcTotal } from '../src/utils/cart.ts'
import type { CartItem } from '../src/utils/cart.ts'
import { formatPrice } from '../src/utils/format.ts'
import { filterProducts, getCategories, searchByPriceRange, groupByCategory } from '../src/utils/product.ts'

let cart: CartItem[] = []
cart = addToCart(cart, products[0])
cart = addToCart(cart, products[0], 2)
cart = addToCart(cart, products[3])
console.log('Số sản phẩm:', countItems(cart))
console.log('Tổng tiền:', formatPrice(calcTotal(cart)))
cart = updateQuantity(cart, products[0].id, 1)
cart = removeFromCart(cart, products[3].id)
console.log(cart.map(item => `${item.product.name} x${item.quantity}`))
console.log('Danh mục:', getCategories(products))
console.log('Porsche, giá tăng dần:', filterProducts(products, { category: 'Porsche', sort: 'asc' }).map(p => p.name))
console.log("Tìm 'Toyota', tối đa 1 tỷ:", filterProducts(products, { keyword: 'Toyota', maxPrice: 1000000000 }).map(p => p.name))
// Bài tập về nhà
console.log('Tìm theo khoảng giá:', searchByPriceRange(products, 500000000, 1000000000).map(p => p.name))
console.log('Số sản phẩm theo danh mục:', groupByCategory(products))

// Kiểm tra bài tập về nhà
const rangeProducts = searchByPriceRange(
  products,
  500000000,
  1000000000
);

console.log(
  "Kiểm tra khoảng giá:",
  rangeProducts.every(
    (p) => p.price >= 500000000 && p.price <= 1000000000
  )
);

const grouped = groupByCategory(products);

console.log(
  "Kiểm tra nhóm danh mục:",
  Object.values(grouped).reduce((sum, count) => sum + count, 0)
    === products.length
);

const lowStock = products.filter(
  (p) => p.stock >= 1 && p.stock <= 5
);

console.log("Sản phẩm sắp hết hàng:", lowStock.length);
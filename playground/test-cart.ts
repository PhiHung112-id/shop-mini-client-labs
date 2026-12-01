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

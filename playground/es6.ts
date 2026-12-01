// 1. let / const
const shopName = 'Đường Đua'
let visitCount = 0
visitCount += 1
// 2. Template string
console.log(`Chào mừng đến ${shopName}! Lượt xem: ${visitCount}`)
// 3. Arrow function và tham số mặc định
const discount = (price: number, percent = 10) => price * (1 - percent / 100)
console.log('Giá sau giảm:', discount(800000000), discount(800000000, 25))
// 4. Destructuring
const product = { id: 1, name: 'Xe demo', price: 800000000, tags: ['mới', 'hot'] }
const { name: productName, price } = product
const [firstTag] = product.tags
console.log(productName, price, firstTag)
// 5. Spread
const updated = { ...product, price: 750000000 }
console.log(product.price, '->', updated.price)
console.log([...product.tags, 'giảm giá'])
// 6. Rest parameter
const sum = (...numbers: number[]) => numbers.reduce((a, b) => a + b, 0)
console.log('Tổng:', sum(1, 2, 3, 4))
// 7. map / filter / find / reduce
const prices = [800000000, 1200000000, 2500000000, 650000000]
const vnd = prices.map(p => p.toLocaleString('vi-VN') + ' đ')
const cheap = prices.filter(p => p < 1000000000)
const firstExpensive = prices.find(p => p > 1000000000)
const total = prices.reduce((acc, p) => acc + p, 0)
console.log({ vnd, cheap, firstExpensive, total })
// 8. Optional chaining và nullish coalescing
type User = { name: string; address?: { city?: string } }
const guest: User = { name: 'Khách' }
console.log(guest.address?.city ?? 'Chưa có địa chỉ')
// 9. Promise / async-await
const fakeFetchProducts = (): Promise<string[]> => new Promise(resolve => setTimeout(() => resolve(["Porsche 911 GT3", "Porsche Taycan Turbo S"]), 500))
async function main() {
  console.log('Đang tải sản phẩm...')
  console.log('Đã tải:', await fakeFetchProducts())
}
main()

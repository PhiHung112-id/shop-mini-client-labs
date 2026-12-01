import type { Product } from '../data/products'

export type SortOrder = 'asc' | 'desc'
export type ProductFilter = {
  keyword?: string
  category?: string
  maxPrice?: number
  sort?: SortOrder
}

export function getCategories(products: Product[]): string[] {
  return Array.from(new Set(products.map(product => product.category)))
}

export function filterProducts(products: Product[], filter: ProductFilter = {}): Product[] {
  const keyword = (filter.keyword ?? '').trim().toLowerCase()
  const result = products.filter(product =>
    product.name.toLowerCase().includes(keyword) &&
    (!filter.category || product.category === filter.category) &&
    (filter.maxPrice === undefined || product.price <= filter.maxPrice)
  )
  if (filter.sort === 'asc') return [...result].sort((a, b) => a.price - b.price)
  if (filter.sort === 'desc') return [...result].sort((a, b) => b.price - a.price)
  return result
}

export function searchByPriceRange(products: Product[], min: number, max: number): Product[] {
  return products.filter(product => product.price >= min && product.price <= max)
}

export function groupByCategory(products: Product[]): Record<string, number> {
  return products.reduce<Record<string, number>>((counts, product) => {
    counts[product.category] = (counts[product.category] ?? 0) + 1
    return counts
  }, {})
}

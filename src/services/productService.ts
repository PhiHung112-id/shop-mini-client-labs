import { api } from './api'
import type { Product } from '../data/products'
import type { Category, ProductQuery, ProductPage } from '../types/api'
import { placeholder, productPhotos } from '../utils/images'

function withPhotos(p: Product): Product {
  return { ...p, image: p.image || placeholder, photos: productPhotos(p.image) }
}

export async function getProducts(query: ProductQuery = {}, signal?: AbortSignal): Promise<ProductPage> {
  const { data } = await api.get<ProductPage>('/products', { params: query, signal })
  return { ...data, items: data.items.map(withPhotos) }
}
export async function getProductById(id: number): Promise<Product> {
  const { data } = await api.get<Product>(`/products/${id}`)
  return withPhotos(data)
}
export async function getCategories(): Promise<Category[]> {
  return (await api.get<Category[]>('/categories')).data
}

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

export type ProductInput = { name: string; price: number; stock: number; categoryId: number; image: string; description: string }
export async function createProduct(input: ProductInput) { return (await api.post<Product>('/products', input)).data }
export async function updateProduct(id: number, input: ProductInput) { return (await api.put<Product>(`/products/${id}`, input)).data }
export async function deleteProduct(id: number) { await api.delete(`/products/${id}`) }

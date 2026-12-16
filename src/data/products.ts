export type Product = {
  id: number
  name: string
  price: number
  image: string
  category: string
  categoryId?: number
  stock: number
  description?: string
  year?: number
  odo?: number
  fuel?: string
  stockCode?: string
  photos?: { rear?: string; interior?: string }
  specs?: Record<string, string>
}

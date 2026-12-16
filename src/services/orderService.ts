import { api } from './api'
import type { Order, OrderInput } from '../types/api'

export async function createOrder(input: OrderInput): Promise<Order> {
  return (await api.post<Order>('/orders', input)).data
}
export async function getOrderById(id: number): Promise<Order> {
  return (await api.get<Order>(`/orders/${id}`)).data
}

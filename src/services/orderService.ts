import { api } from './api'
import type { Order, OrderInput } from '../types/api'

export async function createOrder(input: OrderInput): Promise<Order> {
  return (await api.post<Order>('/orders', input)).data
}
export async function getOrderById(id: number): Promise<Order> {
  return (await api.get<Order>(`/orders/${id}`)).data
}

export type OrderSummary = { id: number; total: number; status: string; createdAt: string; customerName?: string }
export async function getMyOrders() {
  return (await api.get<OrderSummary[]>('/orders/my')).data
}
export async function getOrders(status?: string) {
  return (await api.get<OrderSummary[]>('/orders', { params: { status: status || undefined } })).data
}
export async function updateOrderStatus(id: number, status: string) {
  return (await api.patch<Order>(`/orders/${id}/status`, { status })).data
}

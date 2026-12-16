import { api } from './api'
import type { AuthResponse, User } from '../types/auth'

export async function login(email: string, password: string) {
  return (await api.post<AuthResponse>('/auth/login', { email, password })).data
}
export async function register(fullName: string, email: string, password: string) {
  return (await api.post<AuthResponse>('/auth/register', { fullName, email, password })).data
}
export async function getMe() {
  return (await api.get<User>('/auth/me')).data
}
export async function changePassword(oldPassword: string, newPassword: string) {
  return (await api.put<{ message: string }>('/auth/password', { oldPassword, newPassword })).data
}

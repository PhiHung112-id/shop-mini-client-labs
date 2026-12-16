import axios from 'axios'

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 10000
})

export function getErrorMessage(err: unknown): string {
  if (axios.isAxiosError(err)) {
    const data = err.response?.data
    if (data?.errors?.length) return data.errors.map((e: { message: string }) => e.message).join('; ')
    if (data?.message) return data.message
    if (err.code === 'ERR_NETWORK') return 'Không kết nối được máy chủ. Back-end đã chạy chưa?'
    return err.message
  }
  return 'Đã có lỗi xảy ra'
}

export const TOKEN_KEY = 'shopmini-token'
api.interceptors.request.use(config => {
  const token = localStorage.getItem(TOKEN_KEY)
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})
api.interceptors.response.use(res => res, err => {
  // Sai mật khẩu khi login không phải phiên đăng nhập hết hạn.
  if (err.response?.status === 401 && localStorage.getItem(TOKEN_KEY) &&
      !err.config?.url?.startsWith('/auth/login')) {
    localStorage.removeItem(TOKEN_KEY)
    window.dispatchEvent(new Event('shopmini-logout'))
  }
  return Promise.reject(err)
})

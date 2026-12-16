import type { ReactNode } from 'react'
import { Navigate, useLocation } from 'react-router'
import { useAuth } from '../hooks/useAuth'
export default function ProtectedRoute({ children, role }: { children: ReactNode; role?: 'admin' }) {
  const { user, loading } = useAuth()
  const location = useLocation()
  if (loading) return <p className="status">Đang kiểm tra đăng nhập...</p>
  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }} />
  if (role && user.role !== role) return <p className="status error">Bạn không có quyền truy cập trang này.</p>
  return children
}

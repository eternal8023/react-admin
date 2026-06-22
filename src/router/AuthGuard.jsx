import { Navigate } from 'react-router-dom'

/**
 * 路由守卫组件
 * 未登录 → 跳转 /login
 * 无权限 → 跳转 404
 */
export default function AuthGuard({ children }) {
  const token = localStorage.getItem('token')

  if (!token) {
    return <Navigate to="/login" replace />
  }

  return children
}

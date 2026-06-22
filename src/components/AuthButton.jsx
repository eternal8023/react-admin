import useUserStore from '../store/useUserStore'

/**
 * 权限按钮组件
 * code: 权限标识，如 'user:add'
 * 用户无权限时不渲染子内容
 */
export default function AuthButton({ code, children, fallback = null }) {
  const hasPermission = useUserStore((s) => s.hasPermission)
  const role = useUserStore((s) => s.role)

  // 管理员拥有所有权限
  if (role === 'admin') return children
  if (hasPermission(code)) return children

  return fallback
}

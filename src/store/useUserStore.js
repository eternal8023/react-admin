import { create } from 'zustand'
import { mockUsers, mockPermissions } from '../mock'

const useUserStore = create((set, get) => ({
  // 当前用户信息
  userInfo: null,
  // 权限标识集合
  permissions: [],
  // 角色
  role: '',

  // 登录
  login: (username, password) => {
    return new Promise((resolve, reject) => {
      const user = mockUsers.find(
        (u) => u.username === username && u.password === password,
      )
      if (user && user.status === 1) {
        const token = `mock_token_${user.id}_${Date.now()}`
        localStorage.setItem('token', token)
        localStorage.setItem('userId', String(user.id))
        set({
          userInfo: user,
          permissions: mockPermissions[user.role] || [],
          role: user.role,
        })
        resolve({ user, token })
      } else if (user && user.status === 0) {
        reject(new Error('该账号已被禁用'))
      } else {
        reject(new Error('用户名或密码错误'))
      }
    })
  },

  // 退出登录
  logout: () => {
    localStorage.removeItem('token')
    localStorage.removeItem('userId')
    set({ userInfo: null, permissions: [], role: '' })
  },

  // 根据本地 token 恢复用户状态
  restoreSession: () => {
    const userId = localStorage.getItem('userId')
    if (userId) {
      const user = mockUsers.find((u) => u.id === Number(userId))
      if (user) {
        set({
          userInfo: user,
          permissions: mockPermissions[user.role] || [],
          role: user.role,
        })
      }
    }
  },

  // 检查是否有某权限
  hasPermission: (code) => {
    const { permissions, role } = get()
    if (role === 'admin') return true // 管理员拥有所有权限
    return permissions.includes(code)
  },
}))

export default useUserStore

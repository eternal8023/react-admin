// Mock 用户数据
export const mockUsers = [
  { id: 1, username: 'admin', password: 'admin123', nickname: '超级管理员', avatar: '', role: 'admin', status: 1 },
  { id: 2, username: 'editor', password: 'editor123', nickname: '编辑员', avatar: '', role: 'editor', status: 1 },
  { id: 3, username: 'viewer', password: 'viewer123', nickname: '观察者', avatar: '', role: 'viewer', status: 0 },
]

// Mock 菜单数据 - 每个菜单项包含权限标识
export const mockMenuList = [
  {
    key: '/dashboard',
    label: '仪表盘',
    icon: 'DashboardOutlined',
    roles: ['admin', 'editor', 'viewer'],
  },
  {
    key: '/user',
    label: '用户管理',
    icon: 'UserOutlined',
    roles: ['admin', 'editor'],
    children: [
      { key: '/user/list', label: '用户列表', roles: ['admin', 'editor'] },
      { key: '/user/detail', label: '用户详情', roles: ['admin'] },
    ],
  },
  {
    key: '/system',
    label: '系统设置',
    icon: 'SettingOutlined',
    roles: ['admin'],
    children: [
      { key: '/system/role', label: '角色管理', roles: ['admin'] },
      { key: '/system/menu', label: '菜单管理', roles: ['admin'] },
    ],
  },
]

// Mock 权限标识集合
export const mockPermissions = {
  admin: ['dashboard:view', 'user:list', 'user:add', 'user:edit', 'user:delete', 'user:detail', 'system:role', 'system:menu'],
  editor: ['dashboard:view', 'user:list', 'user:edit'],
  viewer: ['dashboard:view'],
}

// Mock 用户列表数据
export const mockUserList = Array.from({ length: 46 }, (_, i) => ({
  id: i + 1,
  username: `user_${i + 1}`,
  nickname: `用户${i + 1}`,
  email: `user${i + 1}@example.com`,
  phone: `1380000${String(i).padStart(4, '0')}`,
  role: ['admin', 'editor', 'viewer'][i % 3],
  status: i % 5 === 0 ? 0 : 1,
  createTime: `2026-0${(i % 9) + 1}-${String((i % 28) + 1).padStart(2, '0')} 10:00:00`,
}))

// Mock 角色列表
export const mockRoleList = [
  { id: 1, name: '超级管理员', code: 'admin', description: '拥有所有权限', status: 1 },
  { id: 2, name: '编辑员', code: 'editor', description: '可编辑内容，新增用户', status: 1 },
  { id: 3, name: '观察者', code: 'viewer', description: '只能查看仪表盘', status: 1 },
]

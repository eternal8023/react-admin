import { createElement, lazy, Suspense } from 'react'
import {
  DashboardOutlined,
  UserOutlined,
  SettingOutlined,
} from '@ant-design/icons'
import { Spin } from 'antd'

// 图标映射表
const iconMap = {
  DashboardOutlined: createElement(DashboardOutlined),
  UserOutlined: createElement(UserOutlined),
  SettingOutlined: createElement(SettingOutlined),
}

// 懒加载包装器
const lazyLoad = (factory) => {
  const Component = lazy(factory)
  return (
    <Suspense fallback={<Spin size="large" style={{ display: 'flex', justifyContent: 'center', marginTop: 200 }} />}>
      <Component />
    </Suspense>
  )
}

// 递归过滤有权限的菜单
export const filterMenuByRole = (menus, role) => {
  if (!role) return []
  return menus
    .filter((menu) => menu.roles?.includes(role))
    .map((menu) => {
      if (menu.children) {
        const filteredChildren = filterMenuByRole(menu.children, role)
        if (filteredChildren.length === 0) return null
        return { ...menu, children: filteredChildren }
      }
      return menu
    })
    .filter(Boolean)
}

// 递归给菜单加 icon 元素
export const processMenuIcons = (menus) => {
  return menus.map((menu) => {
    const item = { ...menu, icon: iconMap[menu.icon] || null }
    if (item.children) {
      item.children = processMenuIcons(item.children)
    }
    return item
  })
}

// 路由配置
export const routeConfig = [
  {
    path: '/login',
    element: lazyLoad(() => import('../pages/Login')),
  },
  {
    path: '/',
    element: lazyLoad(() => import('../layouts/MainLayout')),
    children: [
      { index: true, element: lazyLoad(() => import('../pages/Dashboard')) },
      { path: 'dashboard', element: lazyLoad(() => import('../pages/Dashboard')) },
      { path: 'user/list', element: lazyLoad(() => import('../pages/User/List')) },
      { path: 'user/detail', element: lazyLoad(() => import('../pages/User/Detail')) },
      { path: 'system/role', element: lazyLoad(() => import('../pages/System/Role')) },
      { path: 'system/menu', element: lazyLoad(() => import('../pages/System/Menu')) },
      { path: '*', element: lazyLoad(() => import('../pages/Error/404')) },
    ],
  },
  { path: '*', element: lazyLoad(() => import('../pages/Error/404')) },
]

import { useState } from 'react'
import { Outlet, useNavigate, useLocation } from 'react-router-dom'
import { Layout, Menu, Button, Breadcrumb, Avatar, Dropdown, theme } from 'antd'
import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  UserOutlined,
  LogoutOutlined,
} from '@ant-design/icons'
import useUserStore from '../store/useUserStore'
import useAppStore from '../store/useAppStore'
import { mockMenuList } from '../mock'
import { filterMenuByRole, processMenuIcons } from '../router/routes'
import styles from './MainLayout.module.css'

const { Header, Sider, Content } = Layout

export default function MainLayout() {
  const navigate = useNavigate()
  const location = useLocation()
  const { collapsed, toggleCollapsed } = useAppStore()
  const { userInfo, logout } = useUserStore()
  const { token: themeToken } = theme.useToken()

  // 根据角色过滤菜单
  const roleMenus = filterMenuByRole(mockMenuList, userInfo?.role)
  const menuItems = processMenuIcons(roleMenus)

  // 菜单点击
  const handleMenuClick = ({ key }) => {
    navigate(key)
  }

  // 退出登录
  const handleLogout = () => {
    logout()
    navigate('/login', { replace: true })
  }

  // 用户名下拉菜单
  const userMenuItems = [
    { key: 'logout', icon: <LogoutOutlined />, label: '退出登录', danger: true },
  ]

  // 获取面包屑
  const getBreadcrumbItems = () => {
    const pathSnippets = location.pathname.split('/').filter((i) => i)
    const items = [{ title: '首页', path: '/' }]

    let url = ''
    pathSnippets.forEach((snippet) => {
      url += `/${snippet}`
      const labelMap = {
        dashboard: '仪表盘',
        user: '用户管理',
        list: '用户列表',
        detail: '用户详情',
        system: '系统设置',
        role: '角色管理',
        menu: '菜单管理',
      }
      items.push({
        title: labelMap[snippet] || snippet,
        path: url,
      })
    })

    // 点击面包屑导航
    return items.map((item, index) => ({
      title: index < items.length - 1 ? (
        <a onClick={() => navigate(item.path)}>{item.title}</a>
      ) : (
        item.title
      ),
      key: item.path,
    }))
  }

  // 获取当前选中菜单
  const selectedKey = '/' + location.pathname.split('/').filter(Boolean).join('/')

  return (
    <Layout className={styles.layout}>
      <Sider
        trigger={null}
        collapsible
        collapsed={collapsed}
        width={220}
        className={styles.sider}
      >
        <div className={`${styles.logo} ${collapsed ? styles.logoCollapsed : ''}`}>
          {collapsed ? 'R' : 'React Admin'}
        </div>
        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[selectedKey]}
          defaultOpenKeys={menuItems.filter((m) => m.children).map((m) => m.key)}
          items={menuItems}
          onClick={handleMenuClick}
        />
      </Sider>

      <Layout style={{ marginLeft: collapsed ? 80 : 220, transition: 'all 0.2s' }}>
        <Header className={styles.header}>
          <div className={styles.headerLeft}>
            <Button
              type="text"
              icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
              onClick={toggleCollapsed}
              className={styles.trigger}
            />
            <Breadcrumb items={getBreadcrumbItems()} className={styles.breadcrumb} />
          </div>

          <div className={styles.headerRight}>
            <Dropdown menu={{ items: userMenuItems, onClick: ({ key }) => key === 'logout' && handleLogout() }}>
              <div className={styles.userInfo}>
                <Avatar size="small" icon={<UserOutlined />} />
                <span>{userInfo?.nickname || '未知用户'}</span>
              </div>
            </Dropdown>
          </div>
        </Header>

        <Content className={styles.content}>
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  )
}

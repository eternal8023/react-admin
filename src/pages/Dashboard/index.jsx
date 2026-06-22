import { Card, Col, Row, Statistic } from 'antd'
import {
  UserOutlined,
  TeamOutlined,
  FileTextOutlined,
  RiseOutlined,
} from '@ant-design/icons'
import AuthButton from '../../components/AuthButton'
import styles from './index.module.css'

export default function Dashboard() {
  const stats = [
    { title: '用户总数', value: 1246, icon: <UserOutlined />, color: '#1677ff' },
    { title: '活跃用户', value: 568, icon: <TeamOutlined />, color: '#52c41a' },
    { title: '文章数量', value: 89, icon: <FileTextOutlined />, color: '#faad14' },
    { title: '今日访问', value: 3280, icon: <RiseOutlined />, color: '#ff4d4f' },
  ]

  return (
    <div className={styles.dashboard}>
      <Row gutter={[16, 16]}>
        {stats.map((item) => (
          <Col xs={24} sm={12} lg={6} key={item.title}>
            <Card hoverable>
              <Statistic
                title={item.title}
                value={item.value}
                prefix={<span style={{ color: item.color }}>{item.icon}</span>}
              />
            </Card>
          </Col>
        ))}
      </Row>

      <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
        <Col xs={24} lg={16}>
          <Card title="欢迎使用 React Admin">
            <p>
              React Admin 是一个基于 React 18+、Ant Design、Zustand 构建的企业级管理后台框架模板。
            </p>
            <h4>技术栈</h4>
            <ul>
              <li>React 19 + Vite 8 — 极速开发体验</li>
              <li>Ant Design 5 — 企业级 UI 组件库</li>
              <li>React Router 7 — 路由管理</li>
              <li>Zustand — 轻量状态管理</li>
              <li>Axios — HTTP 请求封装</li>
            </ul>
            <h4>已内置功能</h4>
            <ul>
              <li>用户登录/退出、Token 认证</li>
              <li>三级权限控制（路由 + 菜单 + 按钮）</li>
              <li>侧边栏布局 + 面包屑导航</li>
              <li>用户管理 CRUD 示例</li>
              <li>角色管理、菜单管理</li>
              <li>404 异常页面</li>
            </ul>
            <AuthButton code="user:add">
              <p style={{ color: '#52c41a', marginTop: 8 }}>
                ✅ 你能看到这条消息，说明你拥有 "user:add" 按钮权限
              </p>
            </AuthButton>
          </Card>
        </Col>
        <Col xs={24} lg={8}>
          <Card title="快捷操作">
            <p>当前登录用户角色将影响可见的菜单和按钮。</p>
            <p><strong>admin</strong> — 全部权限</p>
            <p><strong>editor</strong> — 用户管理 + 仪表盘</p>
            <p><strong>viewer</strong> — 仅仪表盘</p>
          </Card>
        </Col>
      </Row>
    </div>
  )
}

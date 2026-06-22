import { Card, Descriptions, Tag, Button } from 'antd'
import { useNavigate } from 'react-router-dom'
import { ArrowLeftOutlined } from '@ant-design/icons'
import AuthButton from '../../components/AuthButton'

export default function UserDetail() {
  const navigate = useNavigate()

  const userDetail = {
    id: 1,
    username: 'admin',
    nickname: '超级管理员',
    email: 'admin@example.com',
    phone: '13800000001',
    role: 'admin',
    status: 1,
    createTime: '2026-01-01 10:00:00',
  }

  return (
    <Card
      title="用户详情"
      extra={
        <Button icon={<ArrowLeftOutlined />} onClick={() => navigate(-1)}>
          返回
        </Button>
      }
    >
      <AuthButton code="user:detail">
        <Descriptions bordered column={{ xs: 1, sm: 2 }}>
          <Descriptions.Item label="ID">{userDetail.id}</Descriptions.Item>
          <Descriptions.Item label="用户名">{userDetail.username}</Descriptions.Item>
          <Descriptions.Item label="昵称">{userDetail.nickname}</Descriptions.Item>
          <Descriptions.Item label="邮箱">{userDetail.email}</Descriptions.Item>
          <Descriptions.Item label="手机号">{userDetail.phone}</Descriptions.Item>
          <Descriptions.Item label="角色">
            <Tag color="red">管理员</Tag>
          </Descriptions.Item>
          <Descriptions.Item label="状态">
            <Tag color="green">正常</Tag>
          </Descriptions.Item>
          <Descriptions.Item label="创建时间">{userDetail.createTime}</Descriptions.Item>
        </Descriptions>
      </AuthButton>
      <AuthButton code="user:detail" fallback={<p style={{ color: '#999' }}>你无权查看用户详情</p>} />
    </Card>
  )
}

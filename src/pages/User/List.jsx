import { useState, useCallback } from 'react'
import { Table, Button, Space, Input, Select, Tag, Modal, Form, message, Popconfirm } from 'antd'
import { PlusOutlined, SearchOutlined, ReloadOutlined } from '@ant-design/icons'
import AuthButton from '../../components/AuthButton'
import useUserStore from '../../store/useUserStore'
import { mockUserList } from '../../mock'

const { Option } = Select

export default function UserList() {
  const [data, setData] = useState(mockUserList)
  const [loading, setLoading] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)
  const [editingUser, setEditingUser] = useState(null)
  const [searchParams, setSearchParams] = useState({ username: '', role: '' })
  const [form] = Form.useForm()

  const role = useUserStore((s) => s.role)

  // 搜索
  const handleSearch = () => {
    setLoading(true)
    setTimeout(() => {
      const filtered = mockUserList.filter((item) => {
        const matchName = item.username.includes(searchParams.username)
        const matchRole = searchParams.role ? item.role === searchParams.role : true
        return matchName && matchRole
      })
      setData(filtered)
      setLoading(false)
    }, 300)
  }

  // 刷新
  const handleRefresh = () => {
    setSearchParams({ username: '', role: '' })
    setData(mockUserList)
    message.success('已刷新')
  }

  // 新增/编辑
  const handleOpenModal = useCallback((record) => {
    setEditingUser(record)
    if (record) {
      form.setFieldsValue(record)
    } else {
      form.resetFields()
    }
    setModalOpen(true)
  }, [form])

  // 提交表单
  const handleSubmit = async () => {
    try {
      const values = await form.validateFields()
      if (editingUser) {
        setData((prev) => prev.map((item) => (item.id === editingUser.id ? { ...item, ...values } : item)))
        message.success('编辑成功')
      } else {
        const newUser = { id: Date.now(), createTime: new Date().toISOString(), status: 1, ...values }
        setData((prev) => [newUser, ...prev])
        message.success('新增成功')
      }
      setModalOpen(false)
    } catch {
      // form validate failed
    }
  }

  // 删除
  const handleDelete = (id) => {
    setData((prev) => prev.filter((item) => item.id !== id))
    message.success('删除成功')
  }

  const columns = [
    { title: 'ID', dataIndex: 'id', width: 60 },
    { title: '用户名', dataIndex: 'username' },
    { title: '昵称', dataIndex: 'nickname' },
    { title: '邮箱', dataIndex: 'email' },
    {
      title: '角色',
      dataIndex: 'role',
      render: (r) => {
        const roleMap = { admin: '管理员', editor: '编辑员', viewer: '观察者' }
        const colorMap = { admin: 'red', editor: 'blue', viewer: 'green' }
        return <Tag color={colorMap[r]}>{roleMap[r]}</Tag>
      },
    },
    {
      title: '状态',
      dataIndex: 'status',
      render: (s) => <Tag color={s === 1 ? 'green' : 'gray'}>{s === 1 ? '正常' : '禁用'}</Tag>,
    },
    { title: '创建时间', dataIndex: 'createTime' },
    {
      title: '操作',
      key: 'action',
      width: 180,
      render: (_, record) => (
        <Space>
          <AuthButton code="user:edit">
            <Button type="link" size="small" onClick={() => handleOpenModal(record)}>
              编辑
            </Button>
          </AuthButton>
          <AuthButton code="user:delete">
            <Popconfirm title="确定删除?" onConfirm={() => handleDelete(record.id)}>
              <Button type="link" size="small" danger>
                删除
              </Button>
            </Popconfirm>
          </AuthButton>
        </Space>
      ),
    },
  ]

  return (
    <div>
      {/* 搜索区域 */}
      <Space style={{ marginBottom: 16 }} wrap>
        <Input
          placeholder="搜索用户名"
          value={searchParams.username}
          onChange={(e) => setSearchParams((p) => ({ ...p, username: e.target.value }))}
          onPressEnter={handleSearch}
          style={{ width: 200 }}
          prefix={<SearchOutlined />}
          allowClear
        />
        <Select
          placeholder="角色筛选"
          value={searchParams.role || undefined}
          onChange={(v) => setSearchParams((p) => ({ ...p, role: v }))}
          style={{ width: 120 }}
          allowClear
        >
          <Option value="admin">管理员</Option>
          <Option value="editor">编辑员</Option>
          <Option value="viewer">观察者</Option>
        </Select>
        <Button type="primary" icon={<SearchOutlined />} onClick={handleSearch}>
          搜索
        </Button>
        <Button icon={<ReloadOutlined />} onClick={handleRefresh}>
          刷新
        </Button>
      </Space>

      {/* 操作按钮 */}
      <Space style={{ marginBottom: 16, marginLeft: 16 }}>
        <AuthButton code="user:add">
          <Button type="primary" icon={<PlusOutlined />} onClick={() => handleOpenModal(null)}>
            新增用户
          </Button>
        </AuthButton>
      </Space>

      {/* 表格 */}
      <Table
        columns={columns}
        dataSource={data}
        rowKey="id"
        loading={loading}
        pagination={{ showSizeChanger: true, showTotal: (total) => `共 ${total} 条` }}
      />

      {/* 新增/编辑弹窗 */}
      <Modal
        title={editingUser ? '编辑用户' : '新增用户'}
        open={modalOpen}
        onOk={handleSubmit}
        onCancel={() => setModalOpen(false)}
        destroyOnClose
      >
        <Form form={form} layout="vertical" style={{ marginTop: 16 }}>
          <Form.Item name="username" label="用户名" rules={[{ required: true, message: '请输入用户名' }]}>
            <Input placeholder="请输入用户名" />
          </Form.Item>
          <Form.Item name="nickname" label="昵称" rules={[{ required: true, message: '请输入昵称' }]}>
            <Input placeholder="请输入昵称" />
          </Form.Item>
          <Form.Item name="email" label="邮箱">
            <Input placeholder="请输入邮箱" />
          </Form.Item>
          <Form.Item name="phone" label="手机号">
            <Input placeholder="请输入手机号" />
          </Form.Item>
          <Form.Item name="role" label="角色" rules={[{ required: true, message: '请选择角色' }]}>
            <Select placeholder="请选择角色">
              <Option value="admin">管理员</Option>
              <Option value="editor">编辑员</Option>
              <Option value="viewer">观察者</Option>
            </Select>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  )
}

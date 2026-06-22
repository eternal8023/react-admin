import { Card, Table, Tag } from 'antd'
import { mockMenuList } from '../../mock'

export default function MenuManagement() {
  // 扁平化菜单用于展示
  const flattenMenus = (menus, parentLabel = '') => {
    const result = []
    menus.forEach((menu) => {
      result.push({ ...menu, parentLabel: parentLabel || '顶级' })
      if (menu.children) {
        result.push(...flattenMenus(menu.children, menu.label))
      }
    })
    return result
  }

  const data = flattenMenus(mockMenuList)

  const columns = [
    { title: '菜单名称', dataIndex: 'label' },
    { title: '路由路径', dataIndex: 'key' },
    { title: '图标', dataIndex: 'icon' },
    { title: '父级菜单', dataIndex: 'parentLabel' },
    {
      title: '可见角色',
      dataIndex: 'roles',
      render: (roles) => roles?.map((r) => <Tag key={r}>{r}</Tag>),
    },
  ]

  return (
    <Card title="菜单管理">
      <Table columns={columns} dataSource={data} rowKey="key" pagination={false} />
    </Card>
  )
}

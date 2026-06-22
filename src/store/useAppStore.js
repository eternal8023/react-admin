import { create } from 'zustand'

const useAppStore = create((set) => ({
  // 侧边栏折叠状态
  collapsed: false,
  toggleCollapsed: () => set((state) => ({ collapsed: !state.collapsed })),

  // 面包屑
  breadcrumb: [],
  setBreadcrumb: (items) => set({ breadcrumb: items }),
}))

export default useAppStore

import { createHashRouter, Navigate } from 'react-router-dom'
import AuthGuard from './AuthGuard'
import { routeConfig } from './routes'

// 递归包裹 AuthGuard
function wrapWithGuard(routes) {
  return routes.map((route) => {
    if (route.path === '/login') return route
    const wrapped = {
      ...route,
      element: <AuthGuard>{route.element}</AuthGuard>,
    }
    if (route.children) {
      wrapped.children = wrapWithGuard(route.children)
    }
    return wrapped
  })
}

const router = createHashRouter(wrapWithGuard(routeConfig))

export default router

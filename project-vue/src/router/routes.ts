import type { RouteRecordRaw } from 'vue-router'
import BlogView from '../views/BlogView.vue'
import HomeView from '../views/HomeView.vue'
import ErrorPageView from '../views/ErrorPageView.vue'
import { APP_ROUTE_NAMES, APP_ROUTE_PATHS } from './routeConstants'

export { APP_ROUTE_NAMES, APP_ROUTE_PATHS } from './routeConstants'

export const APP_ROUTES: RouteRecordRaw[] = [
  {
    path: APP_ROUTE_PATHS.home,
    name: APP_ROUTE_NAMES.home,
    component: HomeView,
    meta: { navigationLabelKey: 'app.nav.home' },
  },
  {
    path: APP_ROUTE_PATHS.blog,
    name: APP_ROUTE_NAMES.blog,
    component: BlogView,
    meta: { navigationLabelKey: 'app.nav.blog' },
  },
  {
    path: APP_ROUTE_PATHS.blogArticle,
    name: APP_ROUTE_NAMES.blogArticle,
    component: BlogView,
  },
  {
    path: APP_ROUTE_PATHS.notFound,
    name: APP_ROUTE_NAMES.notFound,
    component: ErrorPageView,
  },
]

export const NAVIGATION_ROUTES = APP_ROUTES.flatMap((route) => {
  const labelKey = route.meta?.navigationLabelKey

  return typeof labelKey === 'string'
    ? [{ path: route.path, name: String(route.name), labelKey }]
    : []
})

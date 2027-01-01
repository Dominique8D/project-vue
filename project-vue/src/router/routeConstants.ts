export const APP_ROUTE_PATHS = {
  home: '/',
  blog: '/blog',
  blogArticle: '/blog/:slug',
  notFound: '/:pathMatch(.*)*',
} as const

export const APP_ROUTE_NAMES = {
  home: 'home',
  blog: 'blog',
  blogArticle: 'blog-article',
  notFound: 'not-found',
} as const

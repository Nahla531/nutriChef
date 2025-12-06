export const APP_ROUTES = {
  home: '/',
  recipeDetail: (id: number | string) => `/recipes/${id}`,
} as const

export const ROUTE_PATHS = {
  home: '/',
  recipeDetail: '/recipes/:id',
} as const


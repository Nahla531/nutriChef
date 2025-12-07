export const API_BASE_URL = '/api'

export const API_ENDPOINTS = {
  recipes: {
    search: '/recipes/search',
    detail: (id: number) => `/recipes/${id}`,
    exclude: (id: number) => `/recipes/${id}/exclude`,
  },
} as const


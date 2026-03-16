import { apiRequest } from './client'
import type {
  AuthResponse,
  CreateInboundPayload,
  CreateOutboundPayload,
  CreateUserPayload,
  DashboardSummary,
  InboundFormOptions,
  InboundListItem,
  InboundRecord,
  OutboundFormOptions,
  OutboundRecord,
  PagedResponse,
  ProductDetail,
  ProductImportSummary,
  ProductListItem,
  ProductPayload,
  Profile,
  UserDetail,
  UserListItem,
  UserPayload,
} from './types'

export function login(email: string, password: string) {
  return apiRequest<AuthResponse>('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  })
}

export function getDashboardSummary() {
  return apiRequest<DashboardSummary>('/api/dashboard/summary')
}

export function getProducts(query: string) {
  return apiRequest<PagedResponse<ProductListItem>>(`/api/products${query}`)
}

export function searchProducts(query: string) {
  return apiRequest<PagedResponse<ProductListItem>>(`/api/products/search${query}`)
}

export function getProduct(productId: string) {
  return apiRequest<ProductDetail>(`/api/products/${productId}`)
}

export function createProduct(payload: ProductPayload) {
  return apiRequest<ProductDetail>('/api/products', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export function updateProduct(productId: string, payload: ProductPayload) {
  return apiRequest<ProductDetail>(`/api/products/${productId}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  })
}

export async function importProducts(file: File) {
  const formData = new FormData()
  formData.append('file', file)
  return apiRequest<ProductImportSummary>('/api/products/import', {
    method: 'POST',
    body: formData,
  })
}

export function getInbounds(query: string) {
  return apiRequest<PagedResponse<InboundListItem>>(`/api/inbounds${query}`)
}

export function getInboundOptions() {
  return apiRequest<InboundFormOptions>('/api/inbounds/options')
}

export function createInbound(payload: CreateInboundPayload) {
  return apiRequest<InboundRecord>('/api/inbounds', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export function getOutbounds() {
  return apiRequest<OutboundRecord[]>('/api/outbounds')
}

export function getOutboundOptions() {
  return apiRequest<OutboundFormOptions>('/api/outbounds/options')
}

export function createOutbound(payload: CreateOutboundPayload) {
  return apiRequest<OutboundRecord>('/api/outbounds', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export function getUsers(query: string) {
  return apiRequest<PagedResponse<UserListItem>>(`/api/users${query}`)
}

export function getUser(userId: string) {
  return apiRequest<UserDetail>(`/api/users/${userId}`)
}

export function createUser(payload: CreateUserPayload) {
  return apiRequest<UserDetail>('/api/users', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export function updateUser(userId: string, payload: UserPayload) {
  return apiRequest<UserDetail>(`/api/users/${userId}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  })
}

export function updateUserStatus(userId: number, isActive: boolean) {
  return apiRequest<UserDetail>(`/api/users/${userId}/status`, {
    method: 'PATCH',
    body: JSON.stringify({ isActive }),
  })
}

export function resetUserPassword(userId: number, newPassword: string) {
  return apiRequest<null>(`/api/users/${userId}/reset-password`, {
    method: 'PATCH',
    body: JSON.stringify({ newPassword }),
  })
}

export function getMyProfile() {
  return apiRequest<Profile>('/api/me')
}

export function changeOwnPassword(currentPassword: string, newPassword: string) {
  return apiRequest<null>('/api/me/change-password', {
    method: 'PATCH',
    body: JSON.stringify({ currentPassword, newPassword }),
  })
}
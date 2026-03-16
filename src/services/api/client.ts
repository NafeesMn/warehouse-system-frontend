import type { ApiResponse } from './types'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? ''
const AUTH_STORAGE_KEY = 'warehouse.session'

export class ApiError extends Error {
  status: number
  errors?: Record<string, string>

  constructor(message: string, status: number, errors?: Record<string, string>) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.errors = errors
  }
}

function readStoredToken(): string | null {
  try {
    const rawValue = window.localStorage.getItem(AUTH_STORAGE_KEY)
    if (!rawValue) {
      return null
    }

    const parsedValue = JSON.parse(rawValue) as { accessToken?: string }
    return parsedValue.accessToken ?? null
  } catch {
    return null
  }
}

export async function apiRequest<T>(path: string, init: RequestInit = {}): Promise<T> {
  const headers = new Headers(init.headers)
  const token = readStoredToken()
  const bodyIsFormData = typeof FormData !== 'undefined' && init.body instanceof FormData

  if (!bodyIsFormData && init.body && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json')
  }

  if (token && !headers.has('Authorization')) {
    headers.set('Authorization', `Bearer ${token}`)
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    headers,
  })

  const rawBody = await response.text()
  const payload = rawBody ? (JSON.parse(rawBody) as ApiResponse<T>) : null

  if (!response.ok || (payload && payload.success === false)) {
    const message = payload?.message ?? 'Request failed.'
    const errors = payload?.errors

    if (response.status === 401) {
      window.dispatchEvent(new CustomEvent('auth:unauthorized'))
    }

    throw new ApiError(message, response.status, errors)
  }

  if (!payload) {
    throw new ApiError('Unexpected empty response from server.', response.status)
  }

  return payload.data
}
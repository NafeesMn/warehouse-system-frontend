export type RoleName = 'MANAGER' | 'OPERATOR'

export interface ApiResponse<T> {
  success: boolean
  message: string
  data: T
  errors?: Record<string, string>
  timestamp: string
}

export interface PagedResponse<T> {
  items: T[]
  page: number
  size: number
  totalElements: number
  totalPages: number
  first: boolean
  last: boolean
}

export interface AuthResponse {
  accessToken: string
  tokenType: string
  expiresAt: string
  userId: number
  fullName: string
  email: string
  role: RoleName
}

export interface DashboardSummary {
  totalUsers: number
  totalProducts: number
  totalSuppliers: number
  totalCustomers: number
  totalInboundTransactions: number
  totalOutboundTransactions: number
  lowStockProducts: number
}

export interface ProductListItem {
  productId: number
  sku: string
  name: string
  tags: string | null
  unitPrice: number | null
  currentStock: number
  reorderLevel: number
  updatedAt: string
}

export interface ProductDetail extends ProductListItem {
  description: string | null
  createdAt: string
}

export interface ProductPayload {
  sku: string
  name: string
  description: string
  tags: string
  unitPrice: number | null
  currentStock: number
  reorderLevel: number
}

export interface ProductImportError {
  rowNumber: number
  sku: string | null
  error: string
}

export interface ProductImportSummary {
  insertedCount: number
  updatedCount: number
  failedCount: number
  errors: ProductImportError[]
}

export interface ProductOption {
  productId: number
  sku: string
  name: string
  currentStock: number
}

export interface ReferenceOption {
  id: number
  label: string
  description: string | null
}

export interface InboundFormOptions {
  products: ProductOption[]
  suppliers: ReferenceOption[]
}

export interface OutboundFormOptions {
  products: ProductOption[]
  customers: ReferenceOption[]
}

export interface InboundRecord {
  inboundId: number
  productId: number
  productSku: string
  productName: string
  supplierId: number
  supplierName: string
  quantity: number
  receivedDate: string
  referenceNo: string | null
  remarks: string | null
  createdBy: number
  createdAt: string
  stockAfterUpdate: number
}

export interface InboundListItem {
  inboundId: number
  productId: number
  productSku: string
  productName: string
  supplierId: number
  supplierName: string
  quantity: number
  receivedDate: string
  referenceNo: string | null
  createdAt: string
}

export interface CreateInboundPayload {
  productId: number
  supplierId: number
  quantity: number
  receivedDate: string
  referenceNo: string
  remarks: string
}

export interface OutboundRecord {
  outboundId: number
  productId: number
  productName: string
  customerId: number
  customerName: string
  quantity: number
  shippedDate: string
  referenceNo: string | null
  remarks: string | null
  createdById: number
  createdByName: string
  createdAt: string
}

export interface CreateOutboundPayload {
  productId: number
  customerId: number
  quantity: number
  shippedDate: string
  referenceNo: string
  remarks: string
}

export interface UserListItem {
  userId: number
  fullName: string
  email: string
  roleName: RoleName
  isActive: boolean
  updatedAt: string
}

export interface UserDetail {
  userId: number
  fullName: string
  email: string
  roleName: RoleName
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export interface UserPayload {
  fullName: string
  email: string
  roleName: RoleName
}

export interface CreateUserPayload extends UserPayload {
  password: string
  isActive: boolean
}

export interface Profile {
  userId: number
  fullName: string
  email: string
  roleName: RoleName
  isActive: boolean
  createdAt: string
  updatedAt: string
}
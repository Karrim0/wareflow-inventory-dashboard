// Helper functions for the application

/**
 * Format currency for Saudi Arabia (default) or other locales
 */
export const formatCurrency = (amount: number, locale: string = 'ar-SA', currency: string = 'SAR'): string => {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount)
}

/**
 * Format number with thousand separators
 */
export const formatNumber = (number: number, locale: string = 'ar-SA'): string => {
  return new Intl.NumberFormat(locale).format(number)
}

/**
 * Format date for display
 */
export const formatDate = (date: Date | string, locale: string = 'ar-SA', options?: Intl.DateTimeFormatOptions): string => {
  const dateObj = typeof date === 'string' ? new Date(date) : date
  return new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    ...options,
  }).format(dateObj)
}

/**
 * Format time for display
 */
export const formatTime = (date: Date | string, locale: string = 'ar-SA'): string => {
  const dateObj = typeof date === 'string' ? new Date(date) : date
  return new Intl.DateTimeFormat(locale, {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  }).format(dateObj)
}

/**
 * Format date and time together
 */
export const formatDateTime = (date: Date | string, locale: string = 'ar-SA'): string => {
  const dateObj = typeof date === 'string' ? new Date(date) : date
  return new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  }).format(dateObj)
}

/**
 * Calculate percentage change
 */
export const calculatePercentageChange = (current: number, previous: number): number => {
  if (previous === 0) return 0
  return ((current - previous) / previous) * 100
}

/**
 * Format percentage
 */
export const formatPercentage = (value: number, decimalPlaces: number = 1): string => {
  return `${value.toFixed(decimalPlaces)}%`
}

/**
 * Truncate text
 */
export const truncateText = (text: string, maxLength: number = 50): string => {
  if (text.length <= maxLength) return text
  return text.substring(0, maxLength) + '...'
}

/**
 * Get status badge color
 */
export const getStatusColor = (status: string): string => {
  const colors: Record<string, string> = {
    paid: 'bg-success/10 text-success border-success/20',
    pending: 'bg-warning/10 text-warning border-warning/20',
    partial: 'bg-accent/10 text-accent border-accent/20',
    confirmed: 'bg-primary/10 text-primary border-primary/20',
    draft: 'bg-muted/10 text-muted-foreground border-muted/20',
    cancelled: 'bg-destructive/10 text-destructive border-destructive/20',
    overdue: 'bg-destructive/10 text-destructive border-destructive/20',
  }
  return colors[status] || colors.draft
}

/**
 * Get status label
 */
export const getStatusLabel = (status: string, t: (key: string) => string): string => {
  const labels: Record<string, string> = {
    paid: t('sales.paid'),
    pending: t('sales.pending'),
    partial: t('sales.pending'),
    confirmed: t('sales.confirmed'),
    draft: t('sales.draft'),
    cancelled: t('sales.pending'),
    overdue: t('sales.pending'),
  }
  return labels[status] || status
}

/**
 * Validate email
 */
export const isValidEmail = (email: string): boolean => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return regex.test(email)
}

/**
 * Validate phone number (Saudi Arabia format)
 */
export const isValidPhoneNumber = (phone: string): boolean => {
  const regex = /^(\+966|0)[0-9]{9}$/
  return regex.test(phone)
}

/**
 * Validate SKU
 */
export const isValidSKU = (sku: string): boolean => {
  return sku.length >= 3 && sku.length <= 50
}

/**
 * Calculate invoice totals
 */
export interface InvoiceItem {
  quantity: number
  unitPrice: number
  discount?: number
  taxRate?: number
}

export interface InvoiceTotals {
  subtotal: number
  totalDiscount: number
  totalTax: number
  total: number
}

export const calculateInvoiceTotals = (items: InvoiceItem[], globalDiscount: number = 0): InvoiceTotals => {
  let subtotal = 0
  let totalDiscount = 0
  let totalTax = 0

  items.forEach((item) => {
    const lineSubtotal = item.quantity * item.unitPrice
    const lineDiscount = item.discount || 0
    const lineTaxable = lineSubtotal - lineDiscount
    const lineTax = (lineTaxable * (item.taxRate || 0)) / 100

    subtotal += lineSubtotal
    totalDiscount += lineDiscount
    totalTax += lineTax
  })

  totalDiscount += globalDiscount

  return {
    subtotal,
    totalDiscount,
    totalTax,
    total: subtotal - totalDiscount + totalTax,
  }
}

/**
 * Generate invoice number
 */
export const generateInvoiceNumber = (prefix: string = 'INV', sequence: number): string => {
  const paddedSequence = String(sequence).padStart(6, '0')
  return `${prefix}-${new Date().getFullYear()}-${paddedSequence}`
}

/**
 * Generate customer code
 */
export const generateCustomerCode = (prefix: string = 'CUST', sequence: number): string => {
  const paddedSequence = String(sequence).padStart(5, '0')
  return `${prefix}-${paddedSequence}`
}

/**
 * Debounce function
 */
export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  wait: number
): ((...args: Parameters<T>) => void) => {
  let timeout: NodeJS.Timeout
  return (...args: Parameters<T>) => {
    clearTimeout(timeout)
    timeout = setTimeout(() => func(...args), wait)
  }
}

/**
 * Throttle function
 */
export const throttle = <T extends (...args: any[]) => any>(
  func: T,
  limit: number
): ((...args: Parameters<T>) => void) => {
  let inThrottle: boolean
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args)
      inThrottle = true
      setTimeout(() => (inThrottle = false), limit)
    }
  }
}

/**
 * Check if user has permission
 */
export const hasPermission = (userPermissions: string[], requiredPermission: string): boolean => {
  return userPermissions.includes(requiredPermission)
}

/**
 * Format file size
 */
export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes'
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i]
}

/**
 * Compare two objects for deep equality
 */
export const deepEqual = (obj1: any, obj2: any): boolean => {
  if (obj1 === obj2) return true
  if (obj1 == null || obj2 == null) return false
  if (typeof obj1 !== typeof obj2) return false
  if (typeof obj1 !== 'object') return false

  const keys1 = Object.keys(obj1)
  const keys2 = Object.keys(obj2)

  if (keys1.length !== keys2.length) return false

  for (const key of keys1) {
    if (!keys2.includes(key)) return false
    if (!deepEqual(obj1[key], obj2[key])) return false
  }

  return true
}

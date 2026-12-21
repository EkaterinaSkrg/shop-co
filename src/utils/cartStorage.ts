import type { CartItem } from '../types/CartItem.ts'
import { sizeCollection } from '../constants/sizes.ts'

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value)

const isPositiveInteger = (value: unknown): value is number =>
  typeof value === 'number' && Number.isSafeInteger(value) && value > 0

const isSnapshot = (value: unknown): value is CartItem['snapshot'] =>
  isRecord(value) &&
  typeof value.title === 'string' &&
  typeof value.thumbnail === 'string' &&
  typeof value.price === 'number' &&
  Number.isFinite(value.price) &&
  value.price >= 0

const isCartItem = (value: unknown): value is CartItem =>
  isRecord(value) &&
  isPositiveInteger(value.productId) &&
  isPositiveInteger(value.quantity) &&
  typeof value.size === 'string' &&
  sizeCollection.some((size) => size.value === value.size) &&
  isSnapshot(value.snapshot)

export const readCartFromStorage = (): CartItem[] => {
  try {
    const savedCart = localStorage.getItem('cartId')

    if (savedCart === null) return []

    const data: unknown = JSON.parse(savedCart)

    if (!Array.isArray(data)) return []

    if (!data.every(isCartItem)) return []

    return data
  } catch {
    return []
  }
}

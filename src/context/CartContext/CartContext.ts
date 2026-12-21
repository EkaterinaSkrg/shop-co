import { createContext } from 'react'
import type { CartItem } from '../../types/CartItem.ts'

type CartProviderValue = {
  addToCart: (order: CartItem) => void
  cart: CartItem[]
  handleDecrease: (item: { id: number; size: string }) => void
  handleIncrease: (item: { id: number; size: string }) => void
  handleDeleteProduct: (item: { id: number; size: string }) => void
}

export const CartContext = createContext<CartProviderValue | null>(null)

import { useEffect, useState } from 'react'
import type { CartItem } from '../types/CartItem.ts'
import { readCartFromStorage } from '../utils/cartStorage.ts'

export const useCart = () => {
  const [cart, setCart] = useState<CartItem[]>(readCartFromStorage)

  const addToCart = (order: CartItem) => {
    setCart((prev) => {
      if (
        prev.find(
          (el) => el.productId === order.productId && el.size === order.size,
        )
      ) {
        return prev.map((el) =>
          el.productId === order.productId && el.size === order.size
            ? { ...order, quantity: el.quantity + order.quantity }
            : el,
        )
      } else {
        return [...prev, order]
      }
    })
  }

  const handleDecrease = (item: { id: number; size: string }) => {
    setCart((prev) => {
      return prev.map((el) =>
        el.productId === item.id && el.size === item.size
          ? { ...el, quantity: Math.max(1, el.quantity - 1) }
          : el,
      )
    })
  }

  const handleIncrease = (item: { id: number; size: string }) => {
    setCart((prev) => {
      return prev.map((el) =>
        el.productId === item.id && el.size === item.size
          ? { ...el, quantity: el.quantity + 1 }
          : el,
      )
    })
  }

  const handleDeleteProduct = (item: { id: number; size: string }) => {
    setCart((prev) => {
      return prev.filter(
        (el) => el.productId !== item.id || el.size !== item.size,
      )
    })
  }

  useEffect(() => {
    try {
      localStorage.setItem('cartId', JSON.stringify(cart))
    } catch {
      console.warn(
        'Не удалось сохранить корзину. После обновления страницы изменения могут потеряться.',
      )
    }
  }, [cart])

  return {
    addToCart,
    cart,
    handleDecrease,
    handleIncrease,
    handleDeleteProduct,
  }
}

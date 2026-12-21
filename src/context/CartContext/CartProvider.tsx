import { useCart } from '../../hooks/useCart.ts'
import type { ReactNode } from 'react'
import { CartContext } from './CartContext.ts'

type CartProviderProps = {
  children: ReactNode
}

export const CartProvider = (props: CartProviderProps) => {
  const { children } = props

  const {
    addToCart,
    cart,
    handleDecrease,
    handleIncrease,
    handleDeleteProduct,
  } = useCart()

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        handleDecrease,
        handleIncrease,
        handleDeleteProduct,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

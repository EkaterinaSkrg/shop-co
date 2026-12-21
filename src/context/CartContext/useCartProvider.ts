import { CartContext } from './CartContext.ts'
import { useContext } from 'react'

export const useCartProvider = () => {
  const context = useContext(CartContext)

  if (context === null) {
    throw new Error('Компонент должен находиться внутри CartProvider.Provider')
  }

  return context
}

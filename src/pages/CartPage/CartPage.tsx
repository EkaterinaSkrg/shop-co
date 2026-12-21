import { Breadcrumbs } from '../../components/Breadcrumbs/Breadcrumbs.tsx'
import { useCartProvider } from '../../context/CartContext/useCartProvider.ts'
import styles from './CartPage.module.scss'
import { CartItem } from '../../components/CartItem/CartItem.tsx'
import type { UseProductsResult } from '../../hooks/useProducts.ts'
import { useOutletContext } from 'react-router'
import { OrderSummary } from '../../components/OrderSummary/OrderSummary.tsx'
import { usePromoCode } from '../../hooks/usePromoCode.ts'

const items = [{ to: '/', label: 'Home' }, { label: 'Cart' }]

export const CartPage = () => {
  const { cart, handleDecrease, handleIncrease, handleDeleteProduct } =
    useCartProvider()
  const { products, isLoading, error } = useOutletContext<UseProductsResult>()
  const { appliedCode, isError, handleGetEnteredCode, handleRemovePromoCode } =
    usePromoCode()

  const cartProducts = cart.map((item) => ({
    cartItem: item,
    product: products.find((product) => product.id === item.productId),
  }))

  const subtotal = cartProducts.reduce((sum, item) => {
    return (
      sum + (item.product ? item.product.price * item.cartItem.quantity : 0)
    )
  }, 0)

  const delivery = cartProducts.some((item) => item.product !== undefined)
    ? 10
    : 0
  const profileDiscountPercent = 10
  const promoDiscountPercent = appliedCode?.discountPercent ?? 0

  const discountPercent = profileDiscountPercent + promoDiscountPercent
  const discount = (subtotal * discountPercent) / 100
  const total = subtotal - discount + delivery

  return (
    <>
      <Breadcrumbs items={items} />

      {cart.length === 0 && (
        <div className={`container ${styles.message}`} role="status">
          The cart is empty.
        </div>
      )}

      {isLoading && cart.length > 0 && (
        <div className={`container ${styles.message}`} role="status">
          Please wait, the products are loading.
        </div>
      )}

      {!isLoading && error && cart.length > 0 && (
        <div className={`container ${styles.message}`} role="alert">
          Failed to load products.
        </div>
      )}

      {!isLoading && !error && cart.length > 0 && (
        <div className="container">
          <h1 className={styles.title}>YOUR CART</h1>
          <div className={styles.body}>
            <div className={styles.items}>
              {cartProducts.map((item) => (
                <CartItem
                  item={item}
                  onDecrease={handleDecrease}
                  onIncrease={handleIncrease}
                  onDeleteProduct={handleDeleteProduct}
                  key={`${item.cartItem.productId}-${item.cartItem.size}`}
                />
              ))}
            </div>
            <OrderSummary
              subtotal={subtotal}
              discountPercent={discountPercent}
              discount={discount}
              delivery={delivery}
              total={total}
              isError={isError}
              onGetEnteredCode={handleGetEnteredCode}
              appliedCode={appliedCode}
              onRemovePromoCode={handleRemovePromoCode}
            />
          </div>
        </div>
      )}
    </>
  )
}

import styles from './OrderSummary.module.scss'
import type { SubmitEvent } from 'react'

type OrderSummaryProps = {
  subtotal: number
  discountPercent: number
  discount: number
  delivery: number
  total: number
  isError: boolean
  onGetEnteredCode: (event: SubmitEvent<HTMLFormElement>) => void
  appliedCode: {
    code: string
    discountPercent: number
  } | null
  onRemovePromoCode: () => void
}

export const OrderSummary = (props: OrderSummaryProps) => {
  const {
    subtotal,
    discountPercent,
    discount,
    delivery,
    total,
    isError,
    onGetEnteredCode,
    appliedCode,
    onRemovePromoCode,
  } = props

  return (
    <div className={styles.summary}>
      <h2 className={styles.title}>Order Summary</h2>
      <dl className={styles.totals}>
        <div className={styles.row}>
          <dt className={styles.label}>Subtotal</dt>
          <dd className={styles.value}>{`$${subtotal.toFixed(2)}`}</dd>
        </div>
        <div className={styles.row}>
          <dt className={styles.label}>{`Discount -(${discountPercent}%)`}</dt>
          <dd
            className={`${styles.value} ${styles.valueDiscount}`}
          >{`-$${discount.toFixed(2)}`}</dd>
        </div>
        <div className={styles.row}>
          <dt className={styles.label}>Delivery Fee</dt>
          <dd className={styles.value}>{`$${delivery}`}</dd>
        </div>
        <div className={`${styles.row} ${styles.total}`}>
          <dt className={styles.labelTotal}>Total</dt>
          <dd className={styles.valueTotal}>{`$${total.toFixed(2)}`}</dd>
        </div>
      </dl>
      <form className={styles.formPromo} onSubmit={onGetEnteredCode}>
        <input
          className={styles.inputPromo}
          aria-label="Enter promo code"
          name="promoCode"
          aria-invalid={isError}
          placeholder="Add promo code"
          aria-describedby={isError ? 'promo-error' : undefined}
        />
        <button className="button">Apply</button>
        {isError && (
          <p className={styles.message} role="alert" id="promo-error">
            Invalid promo code, please try again.
          </p>
        )}
        {appliedCode !== null && (
          <div className={styles.appliedCode}>
            <p role="status">{`${appliedCode.code} applied: ${appliedCode.discountPercent}% discount`}</p>
            <button
              type="button"
              onClick={onRemovePromoCode}
              aria-label="Remove promo code"
            >
              <svg
                width="18"
                height="20"
                viewBox="0 0 18 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M17.25 3H13.5V2.25C13.5 1.65326 13.2629 1.08097 12.841 0.65901C12.419 0.237053 11.8467 0 11.25 0H6.75C6.15326 0 5.58097 0.237053 5.15901 0.65901C4.73705 1.08097 4.5 1.65326 4.5 2.25V3H0.75C0.551088 3 0.360322 3.07902 0.21967 3.21967C0.0790178 3.36032 0 3.55109 0 3.75C0 3.94891 0.0790178 4.13968 0.21967 4.28033C0.360322 4.42098 0.551088 4.5 0.75 4.5H1.5V18C1.5 18.3978 1.65804 18.7794 1.93934 19.0607C2.22064 19.342 2.60218 19.5 3 19.5H15C15.3978 19.5 15.7794 19.342 16.0607 19.0607C16.342 18.7794 16.5 18.3978 16.5 18V4.5H17.25C17.4489 4.5 17.6397 4.42098 17.7803 4.28033C17.921 4.13968 18 3.94891 18 3.75C18 3.55109 17.921 3.36032 17.7803 3.21967C17.6397 3.07902 17.4489 3 17.25 3ZM7.5 14.25C7.5 14.4489 7.42098 14.6397 7.28033 14.7803C7.13968 14.921 6.94891 15 6.75 15C6.55109 15 6.36032 14.921 6.21967 14.7803C6.07902 14.6397 6 14.4489 6 14.25V8.25C6 8.05109 6.07902 7.86032 6.21967 7.71967C6.36032 7.57902 6.55109 7.5 6.75 7.5C6.94891 7.5 7.13968 7.57902 7.28033 7.71967C7.42098 7.86032 7.5 8.05109 7.5 8.25V14.25ZM12 14.25C12 14.4489 11.921 14.6397 11.7803 14.7803C11.6397 14.921 11.4489 15 11.25 15C11.0511 15 10.8603 14.921 10.7197 14.7803C10.579 14.6397 10.5 14.4489 10.5 14.25V8.25C10.5 8.05109 10.579 7.86032 10.7197 7.71967C10.8603 7.57902 11.0511 7.5 11.25 7.5C11.4489 7.5 11.6397 7.57902 11.7803 7.71967C11.921 7.86032 12 8.05109 12 8.25V14.25ZM12 3H6V2.25C6 2.05109 6.07902 1.86032 6.21967 1.71967C6.36032 1.57902 6.55109 1.5 6.75 1.5H11.25C11.4489 1.5 11.6397 1.57902 11.7803 1.71967C11.921 1.86032 12 2.05109 12 2.25V3Z"
                  fill="#FF3333"
                />
              </svg>
            </button>
          </div>
        )}
      </form>
      <button
        className={`button ${styles.checkoutButton}`}
        disabled={subtotal === 0}
      >
        Go to Checkout
        <svg
          width="19"
          height="16"
          viewBox="0 0 19 16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M11.6709 0.331972L18.4209 7.08197C18.5258 7.18649 18.609 7.31068 18.6658 7.44743C18.7226 7.58417 18.7518 7.73078 18.7518 7.87885C18.7518 8.02691 18.7226 8.17352 18.6658 8.31027C18.609 8.44701 18.5258 8.57121 18.4209 8.67572L11.6709 15.4257C11.4596 15.6371 11.1729 15.7558 10.8741 15.7558C10.5752 15.7558 10.2885 15.6371 10.0772 15.4257C9.86584 15.2144 9.74711 14.9277 9.74711 14.6288C9.74711 14.33 9.86584 14.0433 10.0772 13.832L14.9063 9.00291L1.125 9.00291C0.826632 9.00291 0.540483 8.88438 0.329505 8.6734C0.118527 8.46243 9.03849e-08 8.17628 9.39429e-08 7.87791C9.75009e-08 7.57954 0.118527 7.29339 0.329505 7.08241C0.540483 6.87144 0.826632 6.75291 1.125 6.75291L14.9063 6.75291L10.0763 1.92385C9.86491 1.7125 9.74617 1.42586 9.74617 1.12697C9.74617 0.828087 9.86491 0.541443 10.0763 0.330098C10.2876 0.118754 10.5742 1.91996e-05 10.8731 1.92031e-05C11.172 1.92067e-05 11.4587 0.118754 11.67 0.330098L11.6709 0.331972Z"
            fill="white"
          />
        </svg>
      </button>
    </div>
  )
}

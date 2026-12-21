import styles from './QuantityControl.module.scss'

type QuantityControlProps = {
  quantityProduct: number
  onIncrease: () => void
  onDecrease: () => void
}

export const QuantityControl = (props: QuantityControlProps) => {
  const { quantityProduct, onIncrease, onDecrease } = props

  return (
    <div className={styles.quantityControl}>
      <button
        className={styles.quantityButton}
        type="button"
        onClick={onDecrease}
        disabled={quantityProduct === 1}
        aria-label="Decrease the quantity"
      >
        −
      </button>
      <span className={styles.quantity}>{quantityProduct}</span>
      <button
        className={styles.quantityButton}
        type="button"
        onClick={onIncrease}
        aria-label="Increase the quantity"
      >
        +
      </button>
    </div>
  )
}

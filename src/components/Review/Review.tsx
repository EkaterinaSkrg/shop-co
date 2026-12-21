import { Rating } from '../Rating/Rating.tsx'
import type { ProductReview } from '../../types/Product.ts'
import styles from './Review.module.scss'

type ReviewProps = {
  value: ProductReview
}

export const Review = (props: ReviewProps) => {
  const { value } = props

  return (
    <div className={styles.card}>
      <Rating rating={value.rating} />
      <span className={styles.name}>{value.reviewerName}</span>
      <p className={styles.text}>{value.comment}</p>
    </div>
  )
}

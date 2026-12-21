import styles from './Rating.module.scss'
import starsFilled from '../../assets/icons/rating/starsFilled.svg'
import starsUnfilled from '../../assets/icons/rating/starsUnfilled.svg'
import type { CSSProperties } from 'react'

type RatingProps = {
  rating?: number
}

type RatingStyle = CSSProperties & {
  '--ratingValue': number
}

export const Rating = (props: RatingProps) => {
  const { rating = 5 } = props

  const value = Number.isFinite(rating) ? Math.min(5, Math.max(0, rating)) : 0

  const ratingStyle: RatingStyle = {
    '--ratingValue': value,
  }

  return (
    <div
      className={styles.rating}
      role="img"
      aria-label={`Rating: ${value} stars`}
      title={`Rating: ${value} stars`}
      style={ratingStyle}
    >
      <div className={styles.stars} aria-hidden="true">
        <img
          className={styles.starsFilled}
          src={starsFilled}
          width={98}
          height={18}
          alt=""
        />
        <img
          className={styles.starsUnfilled}
          src={starsUnfilled}
          width={98}
          height={18}
          alt=""
        />
      </div>
      <span>{value}</span>
    </div>
  )
}

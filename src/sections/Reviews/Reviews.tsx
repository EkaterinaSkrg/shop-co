import styles from './Reviews.module.scss'
import { Review } from '../../components/Review/Review.tsx'
import type { ProductReview } from '../../types/Product.ts'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import { Navigation } from 'swiper/modules'

type ReviewsProps = {
  title?: string
  value: ProductReview[]
  isLoading?: boolean
  error?: string | null
  compact?: boolean
}

export const Reviews = (props: ReviewsProps) => {
  const { title, value, isLoading, error, compact } = props

  return (
    <section
      className={`container ${styles.section} ${compact ? styles.compact : ''}`}
    >
      <div className={styles.header}>
        {title && <h2>{title}</h2>}
        {!isLoading && !error && value.length > 0 && (
          <div className={styles.sliderNavigation}>
            <button
              className={styles.buttonArrowLeft}
              type="button"
              aria-label="Previous reviews"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 19 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M7.08089 0.332033L0.330892 7.08203C0.226013 7.18655 0.142797 7.31074 0.0860175 7.44749C0.0292357 7.58423 5.62635e-06 7.73084 5.62811e-06 7.87891C5.62988e-06 8.02697 0.0292357 8.17358 0.0860175 8.31033C0.142797 8.44708 0.226013 8.57127 0.330892 8.67578L7.08089 15.4258C7.29224 15.6371 7.57888 15.7559 7.87777 15.7559C8.17665 15.7559 8.4633 15.6371 8.67464 15.4258C8.88599 15.2144 9.00472 14.9278 9.00472 14.6289C9.00472 14.33 8.88599 14.0434 8.67464 13.832L3.84558 9.00297L17.6268 9.00297C17.9252 9.00297 18.2113 8.88444 18.4223 8.67347C18.6333 8.46249 18.7518 8.17634 18.7518 7.87797C18.7518 7.5796 18.6333 7.29345 18.4223 7.08248C18.2113 6.8715 17.9252 6.75297 17.6268 6.75297L3.84558 6.75297L8.67558 1.92391C8.88693 1.71256 9.00566 1.42592 9.00566 1.12703C9.00566 0.828148 8.88693 0.541504 8.67558 0.330159C8.46424 0.118815 8.17759 8.02347e-05 7.87871 8.02383e-05C7.57982 8.02419e-05 7.29318 0.118815 7.08183 0.330159L7.08089 0.332033Z"
                  fill="black"
                />
              </svg>
            </button>
            <button
              className={styles.buttonArrowRight}
              type="button"
              aria-label="Next reviews"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 19 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M11.6709 0.332033L18.4209 7.08203C18.5258 7.18655 18.609 7.31074 18.6658 7.44749C18.7226 7.58423 18.7518 7.73084 18.7518 7.87891C18.7518 8.02697 18.7226 8.17358 18.6658 8.31033C18.609 8.44708 18.5258 8.57127 18.4209 8.67578L11.6709 15.4258C11.4596 15.6371 11.1729 15.7559 10.8741 15.7559C10.5752 15.7559 10.2885 15.6371 10.0772 15.4258C9.86584 15.2144 9.74711 14.9278 9.74711 14.6289C9.74711 14.33 9.86584 14.0434 10.0772 13.832L14.9063 9.00297L1.125 9.00297C0.826632 9.00297 0.540483 8.88444 0.329505 8.67347C0.118527 8.46249 9.03849e-08 8.17634 9.39429e-08 7.87797C9.75009e-08 7.5796 0.118527 7.29345 0.329505 7.08248C0.540483 6.8715 0.826632 6.75297 1.125 6.75297L14.9063 6.75297L10.0763 1.92391C9.86491 1.71256 9.74617 1.42592 9.74617 1.12703C9.74617 0.828148 9.86491 0.541504 10.0763 0.330159C10.2876 0.118815 10.5742 8.02347e-05 10.8731 8.02383e-05C11.172 8.02419e-05 11.4587 0.118815 11.67 0.330159L11.6709 0.332033Z"
                  fill="black"
                />
              </svg>
            </button>
          </div>
        )}
      </div>
      <div>
        {!isLoading && !error && value.length > 0 && (
          <Swiper
            slidesPerView={1}
            slidesPerGroup={1}
            breakpoints={{
              768: {
                slidesPerView: 2,
                slidesPerGroup: 2,
              },
              1024: {
                slidesPerView: 3,
                slidesPerGroup: 3,
              },
            }}
            spaceBetween={20}
            modules={[Navigation]}
            navigation={{
              prevEl: `.${styles.buttonArrowLeft}`,
              nextEl: `.${styles.buttonArrowRight}`,
            }}
          >
            {value.map((review) => (
              <SwiperSlide className={styles.item} key={review.comment}>
                <Review value={review} />
              </SwiperSlide>
            ))}
          </Swiper>
        )}
        {isLoading && (
          <div className={styles.message} role="status">
            Please wait, reviews are loading.
          </div>
        )}

        {!isLoading && error && (
          <div className={styles.message} role="alert">
            Failed to load reviews.
          </div>
        )}

        {!isLoading && !error && value.length === 0 && (
          <div className={styles.message}>No reviews.</div>
        )}
      </div>
    </section>
  )
}

import styles from './Hero.module.scss'
import hero from '../../assets/images/hero.webp'

export const Hero = () => {
  const metrics = [
    {
      quantity: '200+',
      description: 'International Brands',
    },
    {
      quantity: '2,000+',
      description: 'High-Quality Products',
    },
    {
      quantity: '30,000+',
      description: 'Happy Customers',
    },
  ]

  return (
    <section className={styles.hero}>
      <div className={`container ${styles.heroInner}`}>
        <div className={styles.body}>
          <h1 className={styles.title}>FIND CLOTHES THAT MATCH YOUR STYLE</h1>
          <p className={styles.description}>
            Browse through our diverse range of meticulously crafted garments,
            designed to bring out your individuality and cater to your sense of
            style.
          </p>
          <button className={`button ${styles.shopButton}`} type="button">
            Shop Now
          </button>
          <div className={styles.metrics}>
            {metrics.map((el, index) => (
              <div className={styles.metric} key={index}>
                <span className={styles.metricsQuantity}>{el.quantity}</span>
                <span className={styles.metricsDescription}>
                  {el.description}
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className={styles.heroVisual}>
          <img
            className={styles.heroImage}
            src={hero}
            alt="Модели в одежде SHOP.CO"
          />
        </div>
      </div>
    </section>
  )
}

import styles from './ClothingCategories.module.scss'
import { categories } from '../../constants/categories.ts'

export const ClothingCategories = () => {
  return (
    <section className="container">
      <div className={styles.section}>
        <h2 className={styles.title}>SHOP BY CATEGORY</h2>
        <ul className={styles.list}>
          {categories.map((el) => (
            <li key={el.slug}>
              <a className={styles.categoryLink}>
                <img
                  className={styles.image}
                  alt={''}
                  src={el.image}
                  loading="lazy"
                />
                <div className={styles.nameCategory}>
                  {el.title.split(' ').map((word, index) => (
                    <span className={styles.word} key={index}>
                      {word}
                    </span>
                  ))}
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

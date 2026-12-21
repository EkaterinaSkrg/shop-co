import { ProductCard } from '../../components/ProductCard/ProductCard.tsx'
import styles from './ProductSection.module.scss'
import type { Product } from '../../types/Product.ts'

type ProductSectionProps = {
  title: string
  products: Product[]
  isLoading: boolean
  error: string | null
}

export const ProductSection = (props: ProductSectionProps) => {
  const { title, products, isLoading, error } = props

  return (
    <section className={`container ${styles.section}`}>
      <h2 className={styles.title}>{title}</h2>
      {!isLoading && !error && products.length > 0 && (
        <>
          <ul className={styles.list}>
            {products.map((product) => (
              <li className={styles.item} key={product.id}>
                <ProductCard product={product} />
              </li>
            ))}
          </ul>
          <button className={styles.button}>View All</button>
        </>
      )}
      {isLoading && (
        <div className={styles.message} role="status">
          Please wait, the products are loading.
        </div>
      )}

      {!isLoading && error && (
        <div className={styles.message} role="alert">
          Failed to load products.
        </div>
      )}

      {!isLoading && !error && products.length === 0 && (
        <div className={styles.message}>No products available.</div>
      )}
    </section>
  )
}

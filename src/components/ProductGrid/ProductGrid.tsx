import { ProductCard } from '../ProductCard/ProductCard.tsx'
import type { Product } from '../../types/Product.ts'
import styles from './ProductGrid.module.scss'

type ProductGridProps = {
  products: Product[]
}

export const ProductGrid = (props: ProductGridProps) => {
  const { products } = props
  return (
    <div className={styles.grid}>
      {products.map((product) => (
        <ProductCard product={product} key={product.id} />
      ))}
    </div>
  )
}

import styles from './ProductCard.module.scss'
import { Rating } from '../Rating/Rating.tsx'
import type { Product } from '../../types/Product.ts'
import { Link } from 'react-router'

type ProductCardProps = {
  product: Product
}

export const ProductCard = (props: ProductCardProps) => {
  const { product } = props

  return (
    <Link to={`/productPage/${product.id}`} className={styles.card}>
      <img className={styles.img} alt={product.title} src={product.images[0]} />
      <div className={styles.body}>
        <h3 className={styles.name}>{product.title}</h3>
        {product.rating !== null && <Rating rating={product.rating} />}
        <div className={styles.price}>{`$${product.price}`}</div>
      </div>
    </Link>
  )
}

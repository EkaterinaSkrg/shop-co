import type { Product } from '../../types/Product.ts'
import styles from './ProductOverview.module.scss'
import { Rating } from '../../components/Rating/Rating.tsx'
import { useState } from 'react'
import { QuantityControl } from '../../components/QuantityControl/QuantityControl.tsx'
import type { SubmitEvent } from 'react'
import { useCartProvider } from '../../context/CartContext/useCartProvider.ts'
import { sizeCollection } from '../../constants/sizes.ts'

type ProductOverviewProps = {
  product: Product
}

export const ProductOverview = (props: ProductOverviewProps) => {
  const { product } = props

  const [selectImgIndex, setSelectImgIndex] = useState<number>(0)
  const [quantityProduct, setQuantityProduct] = useState<number>(1)
  const [isAdded, setIsAdded] = useState<boolean>(false)
  const { addToCart } = useCartProvider()

  const handleIncrease = () => {
    setIsAdded(false)
    setQuantityProduct((prev) => prev + 1)
  }

  const handleDecrease = () => {
    setIsAdded(false)
    setQuantityProduct((prev) => Math.max(1, prev - 1))
  }

  const handleAddToCart = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()

    const size = new FormData(event.currentTarget).get('size')

    if (typeof size !== 'string') return

    const order = {
      productId: product.id,
      size: size,
      quantity: quantityProduct,
      snapshot: {
        title: product.title,
        thumbnail: product.thumbnail,
        price: product.price,
      },
    }
    setIsAdded(true)
    addToCart(order)
  }

  return (
    <section className={`container ${styles.section}`}>
      <div className={styles.gallery}>
        <div className={styles.previews}>
          <div className={styles.previewsInner}>
            {product.images.slice(0, 3).map((el, index) => (
              <button
                key={el}
                type="button"
                onClick={() => setSelectImgIndex(index)}
                aria-label={`Show photo ${index + 1}`}
                aria-pressed={index === selectImgIndex}
              >
                <img className={styles.imgSmall} alt="" src={el} />
              </button>
            ))}
          </div>
        </div>
        <img
          className={styles.imgBig}
          alt={product.title}
          src={product.images[selectImgIndex]}
        />
      </div>
      <div className={styles.body}>
        <div>
          <h1 className={styles.title}>{product.title}</h1>
        </div>
        <Rating rating={product.rating} />
        <div>
          <span className={styles.price}>{`$${product.price}`}</span>
        </div>
        <form className={styles.form} onSubmit={handleAddToCart}>
          <fieldset
            className={styles.sizeCollection}
            onChange={() => setIsAdded(false)}
          >
            <legend>Choose Size</legend>
            <div className={styles.sizeInner}>
              {sizeCollection.map((el) => (
                <label className={styles.sizeItem} key={el.value}>
                  <input
                    className={styles.input}
                    type="radio"
                    name="size"
                    value={el.value}
                    required
                  />
                  {el.label}
                </label>
              ))}
            </div>
          </fieldset>
          <div className={styles.formInner}>
            <QuantityControl
              quantityProduct={quantityProduct}
              onIncrease={handleIncrease}
              onDecrease={handleDecrease}
            />
            <button className={`button ${styles.formButton}`} type="submit">
              Add to Cart
            </button>
          </div>
          <p className={styles.message} role="status">
            {isAdded ? 'Added to cart' : ''}
          </p>
        </form>
      </div>
    </section>
  )
}

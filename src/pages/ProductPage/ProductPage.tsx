import { ProductOverview } from '../../sections/ProductOverview/ProductOverview.tsx'
import { ProductInformation } from '../../sections/ProductInformation/ProductInformation.tsx'
import { ProductSection } from '../../sections/ProductSection/ProductSection.tsx'
import { useOutletContext, useParams } from 'react-router'
import styles from './ProductPage.module.scss'
import type { UseProductsResult } from '../../hooks/useProducts.ts'
import { useEffect } from 'react'
import { Breadcrumbs } from '../../components/Breadcrumbs/Breadcrumbs.tsx'

export const ProductPage = () => {
  const { products, isLoading, error } = useOutletContext<UseProductsResult>()
  const { productId } = useParams()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [productId])

  const product = products.find((product) => product.id === Number(productId))

  const similarProducts = product
    ? products
        .filter(
          (el) => el.category === product.category && el.id !== product.id,
        )
        .slice(0, 4)
    : []

  const items = product
    ? [
        { to: '/', label: 'Home' },
        { to: '/catalog', label: 'Catalog' },
        { label: product.title },
      ]
    : []

  return (
    <>
      {isLoading && (
        <div className={`container ${styles.message}`} role="status">
          Please wait, product is loading.
        </div>
      )}

      {!isLoading && error && (
        <div className={`container ${styles.message}`} role="alert">
          Failed to load product.
        </div>
      )}

      {!isLoading && !error && !product && (
        <div className={`container ${styles.message}`}>Product not found.</div>
      )}
      {!isLoading && !error && product && (
        <>
          <Breadcrumbs items={items} />
          <ProductOverview key={product.id} product={product} />
          <ProductInformation product={product} />
          {similarProducts.length > 0 && (
            <ProductSection
              title="YOU MIGHT ALSO LIKE"
              products={similarProducts}
              isLoading={isLoading}
              error={error}
            />
          )}
        </>
      )}
    </>
  )
}

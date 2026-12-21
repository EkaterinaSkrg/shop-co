import type { Product } from '../../types/Product.ts'
import { useState } from 'react'
import styles from './ProductInformation.module.scss'
import { Reviews } from '../Reviews/Reviews.tsx'
import type { KeyboardEvent } from 'react'

type ProductInformationProps = {
  product: Product
}

const tabsNavigation = [
  {
    id: 'description',
    label: 'Description',
  },
  {
    id: 'reviews',
    label: 'Reviews',
  },
  {
    id: 'service',
    label: 'Service',
  },
] as const

export const ProductInformation = (props: ProductInformationProps) => {
  const { product } = props

  const [selectTab, setSelectTab] = useState<
    'description' | 'reviews' | 'service'
  >('description')

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return

    event.preventDefault()

    const direction = event.key === 'ArrowRight' ? 1 : -1
    const count = tabsNavigation.length
    const nextIndex = (index + direction + count) % count
    const nextTab = tabsNavigation[nextIndex]

    setSelectTab(nextTab.id)
    document.getElementById(`tab-${nextTab.id}`)?.focus()
  }

  return (
    <section className="container">
      <div
        className={styles.tabsNavigation}
        role="tablist"
        aria-label="Product information"
      >
        {tabsNavigation.map((el, index) => (
          <button
            className={`${styles.navButton} ${el.id === selectTab ? styles.active : ''} `}
            key={el.id}
            type="button"
            role="tab"
            id={`tab-${el.id}`}
            aria-controls={`panel-${el.id}`}
            aria-selected={el.id === selectTab}
            tabIndex={el.id === selectTab ? 0 : -1}
            onClick={() => setSelectTab(el.id)}
            onKeyDown={(event) => handleTabKeyDown(event, index)}
          >
            {el.label}
          </button>
        ))}
      </div>

      <div
        role="tabpanel"
        id="panel-description"
        aria-labelledby="tab-description"
        hidden={selectTab !== 'description'}
        tabIndex={0}
      >
        {selectTab === 'description' && (
          <div className={styles.description}>
            <p>{product.description}</p>
          </div>
        )}
      </div>

      <div
        role="tabpanel"
        id="panel-reviews"
        aria-labelledby="tab-reviews"
        hidden={selectTab !== 'reviews'}
        tabIndex={0}
      >
        {selectTab === 'reviews' && <Reviews value={product.reviews} compact />}
      </div>

      <div
        role="tabpanel"
        id="panel-service"
        aria-labelledby="tab-service"
        hidden={selectTab !== 'service'}
        tabIndex={0}
      >
        {selectTab === 'service' && (
          <ul className={styles.description}>
            <li>
              {' '}
              <span className={styles.serviceItem}>DELIVERY:</span>{' '}
              {product.shippingInformation}
            </li>
            <li>
              <span className={styles.serviceItem}>PRODUCT WARRANTY:</span>{' '}
              {product.warrantyInformation}
            </li>
            <li>
              <span className={styles.serviceItem}>RETURN POLICY:</span>{' '}
              {product.returnPolicy}
            </li>
          </ul>
        )}
      </div>
    </section>
  )
}

import { Hero } from '../sections/Hero/Hero.tsx'
import { Brands } from '../components/Brands/Brands.tsx'
import { ProductSection } from '../sections/ProductSection/ProductSection.tsx'
import { ClothingCategories } from '../sections/ClothingCategories/ClothingCategories.tsx'
import { Reviews } from '../sections/Reviews/Reviews.tsx'
import { useOutletContext } from 'react-router'
import type { UseProductsResult } from '../hooks/useProducts.ts'

export const HomePage = () => {
  const {
    previewNewProducts,
    isLoading,
    error,
    previewTopRatingProducts,
    previewTopReviews,
  } = useOutletContext<UseProductsResult>()

  return (
    <>
      <Hero />
      <Brands />
      <ProductSection
        title="NEW ARRIVALS"
        products={previewNewProducts}
        isLoading={isLoading}
        error={error}
      />
      <ProductSection
        title="TOP RATED"
        products={previewTopRatingProducts}
        isLoading={isLoading}
        error={error}
      />
      <ClothingCategories />
      <Reviews
        title="OUR HAPPY CUSTOMERS"
        value={previewTopReviews}
        isLoading={isLoading}
        error={error}
      />
    </>
  )
}

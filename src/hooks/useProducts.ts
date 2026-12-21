import { useEffect, useState } from 'react'
import { getProducts } from '../api/products.ts'
import type { Product } from '../types/Product.ts'
import { categories } from '../constants/categories.ts'

export type UseProductsResult = ReturnType<typeof useProducts>

export const useProducts = () => {
  const [products, setProducts] = useState<Product[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const controller = new AbortController()

    const slugs = categories.map((category) => category.slug)

    const loadProducts = async () => {
      try {
        const products = await getProducts(controller.signal, slugs)

        if (!controller.signal.aborted) {
          setProducts(products)
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          setError(
            error instanceof Error
              ? error.message
              : 'Не удалось загрузить товары',
          )
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false)
        }
      }
    }

    void loadProducts()

    return () => {
      controller.abort()
    }
  }, [])

  const newProducts = [...products].sort(
    (a, b) =>
      new Date(b.meta.createdAt).getTime() -
      new Date(a.meta.createdAt).getTime(),
  )
  const previewNewProducts = newProducts.slice(0, 4)

  const topRatingProducts = [...products].sort((a, b) => b.rating - a.rating)
  const previewTopRatingProducts = topRatingProducts.slice(0, 4)

  const reviews = products
    .flatMap((el) => el.reviews)
    .sort((a, b) => b.rating - a.rating)

  const seenComments = new Set<string>()
  const previewTopReviews = reviews
    .filter((el) => {
      const text = el.comment.trim().toLowerCase()

      if (seenComments.has(text)) return false

      seenComments.add(text)
      return true
    })
    .slice(0, 9)

  return {
    isLoading,
    error,
    previewNewProducts,
    previewTopRatingProducts,
    previewTopReviews,
    products,
  }
}

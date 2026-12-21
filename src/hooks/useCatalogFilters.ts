import { useState, type SubmitEvent } from 'react'
import type { Product } from '../types/Product.ts'

export type Price = {
  min: number
  max: number
}

type Filters = {
  categories: string[]
  price: Price | null
  sizes: string[]
}

type SortOrder = 'default' | 'price-asc' | 'price-desc'

export const useCatalogFilters = (products: Product[]) => {
  const initialFilters: Filters = {
    categories: [],
    price: null,
    sizes: [],
  }

  const [draftPriceRange, setDraftPriceRange] = useState<Price | null>(null)
  const [applyFilters, setApplyFilters] = useState<Filters>(initialFilters)
  const [sortOrder, setSortOrder] = useState<SortOrder>('default')

  const prices = (products ?? []).map((product) => product.price)
  const priceBounds =
    prices.length > 0
      ? { min: Math.min(...prices), max: Math.max(...prices) }
      : null

  const setMinPrice = (value: number) => {
    if (!priceBounds) return

    setDraftPriceRange((prev) => {
      const range = prev ?? priceBounds
      return { ...range, min: Math.min(value, range.max) }
    })
  }

  const setMaxPrice = (value: number) => {
    if (!priceBounds) return

    setDraftPriceRange((prev) => {
      const range = prev ?? priceBounds
      return { ...range, max: Math.max(value, range.min) }
    })
  }

  const handleApplyFilters = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const selectedCategories = formData
      .getAll('categories')
      .filter((value) => typeof value === 'string')
    const selectedSizes = formData
      .getAll('size')
      .filter((value) => typeof value === 'string')

    setApplyFilters({
      categories: selectedCategories,
      price: draftPriceRange,
      sizes: selectedSizes,
    })
  }

  const { categories, price } = applyFilters

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      categories.length === 0 || categories.includes(product.category)

    const matchesPrice =
      price === null ||
      (product.price >= price.min && product.price <= price.max)

    return matchesCategory && matchesPrice
  })

  const handleSortChange = (value: string) => {
    if (
      value === 'default' ||
      value === 'price-asc' ||
      value === 'price-desc'
    ) {
      setSortOrder(value)
    }
  }

  const sortedProducts =
    sortOrder === 'default'
      ? filteredProducts
      : sortOrder === 'price-asc'
        ? [...filteredProducts].sort((a, b) => a.price - b.price)
        : [...filteredProducts].sort((a, b) => b.price - a.price)

  return {
    draftPriceRange,
    priceBounds,
    setMinPrice,
    setMaxPrice,
    handleApplyFilters,
    filteredProducts,
    sortOrder,
    handleSortChange,
    sortedProducts,
  }
}

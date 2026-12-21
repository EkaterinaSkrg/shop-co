import type { Product } from '../types/Product.ts'

type ProductResponse = {
  products: Product[]
}

export const getProducts = async (
  signal: AbortSignal,
  categories: string[],
): Promise<Product[]> => {
  const getProductsByCategory = async (
    category: string,
  ): Promise<Product[]> => {
    const response = await fetch(
      `https://dummyjson.com/products/category/${category}`,
      { signal },
    )

    if (!response.ok) {
      throw new Error(`Не удалось загрузить товары: ${response.status}`)
    }

    const data: ProductResponse = await response.json()

    return data.products
  }

  const requests = categories.map((category) => getProductsByCategory(category))

  const results = await Promise.all(requests)
  return results.flat()
}

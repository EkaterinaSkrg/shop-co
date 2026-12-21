export type CartItem = {
  productId: number
  size: string
  quantity: number
  snapshot: {
    title: string
    thumbnail: string
    price: number
  }
}

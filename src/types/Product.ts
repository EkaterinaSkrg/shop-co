export interface Product {
  id: number
  title: string
  rating: number
  price: number
  images: string[]
  meta: {
    createdAt: string
  }
  reviews: ProductReview[]
  description: string
  shippingInformation: string
  warrantyInformation: string
  returnPolicy: string
  category: string
  thumbnail: string
}

export interface ProductReview {
  rating: number
  comment: string
  reviewerName: string
}

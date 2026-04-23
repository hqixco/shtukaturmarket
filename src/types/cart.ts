export type CartItem = {
  id: string
  title: string
  article: string
  image: string
  price: number
  quantity: number
  inStock: boolean
  updatedAgo?: string
  isUpdated?: boolean
}

export type UpsellItem = {
  id: string
  title: string
  image: string
  price: number
  inStock: boolean
}

export type CartSummary = {
  productsLabel: string
  productsPrice: number
  deliveryLabel: string
  deliveryPriceText: string
  discountLabel: string
  discountPriceText: string
  totalPrice: number
}

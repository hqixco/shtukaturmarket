export type ProductModalData = {
  id: string
  article: string
  badge?: string
  title: string
  subtitle: string
  price: number
  priceUnit?: string
  rating: number
  reviewCount: number
  boughtRecentlyText: string
  isFavourite?: boolean
  inStock: boolean
  gallery: string[]
  description: string[]
  specs: { label: string; value: string }[]
  deliveryItems: { title: string; subtitle: string }[]
  bundleItems: {
    id: string
    title: string
    image: string
    price: number
    inStock: boolean
  }[]
  bundleTotal: number
  bundleOldPrice?: number
  bundleDiscountText?: string
}

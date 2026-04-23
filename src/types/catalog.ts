export type CatalogFilterOption = {
  label: string
  count: number
  checked?: boolean
}

export type CatalogFilterGroup = {
  id: string
  title: string
  type: 'range' | 'checkbox'
  options?: CatalogFilterOption[]
  min?: number
  max?: number
}

export type CatalogProductItem = {
  id: string
  title: string
  price: string
  oldPrice?: string
  badge?: 'Хит' | 'Новинка' | '-10%'
  inStock: boolean
  image: string
  isFavourite?: boolean
  isAdded?: boolean
}

export type CatalogPageContent = {
  title: string
  tabs: string[]
  sortOptions: string[]
  filters: CatalogFilterGroup[]
  products: CatalogProductItem[]
}

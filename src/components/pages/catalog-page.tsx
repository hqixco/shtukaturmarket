import { useEffect, useMemo, useState } from 'react'
import { catalogPageContent, catalogProductMeta } from '../../data/catalog'
import { CatalogGrid } from '../catalog/catalog-grid'
import { CatalogLayout } from '../catalog/catalog-layout'
import { CatalogPagination } from '../catalog/catalog-pagination'
import { CatalogSidebar } from '../catalog/catalog-sidebar'
import { CatalogTabs } from '../catalog/catalog-tabs'
import { CatalogToolbar } from '../catalog/catalog-toolbar'
import { buildProductModalData } from '../../data/product'
import { ProductModal } from '../product/product-modal'
import type { CatalogProductItem } from '../../types/catalog'
import './catalog-page.css'

type CatalogPageProps = {
  favorites: number[]
  cart: Record<number, number>
  searchQuery: string
  onToggleFavorite: (productId: number) => void
  onAddToCart: (productId: number) => void
  onRemoveFromCart: (productId: number) => void
}

const PAGE_SIZE = 8

function parsePrice(value: string) {
  return Number(value.replace(/[^\d]/g, ''))
}

function getDefaultPriceRange() {
  const prices = catalogPageContent.products.map((product) => parsePrice(product.price))

  return {
    min: Math.min(...prices),
    max: Math.max(...prices),
  }
}

function matchesTab(product: CatalogProductItem, activeTab: string) {
  if (activeTab === 'Все') {
    return true
  }

  if (activeTab === 'Хиты') {
    return product.badge === 'Хит'
  }

  if (activeTab === 'Новинки') {
    return product.badge === 'Новинка'
  }

  return catalogProductMeta[product.id]?.isPro ?? false
}

function toTitleCase(value: string) {
  if (!value) {
    return value
  }

  return value.charAt(0).toUpperCase() + value.slice(1)
}

function getToolTypeTitle(value: string) {
  const titleMap: Record<string, string> = {
    'Фасадный шпатель': 'фасадные шпатели',
    Гладилка: 'гладилки',
    'Угловой шпатель': 'угловые шпатели',
    'Сменное полотно': 'сменные полотна',
  }

  return titleMap[value] ?? value.toLowerCase()
}

function joinTitleParts(values: string[]) {
  if (values.length === 0) {
    return ''
  }

  if (values.length === 1) {
    return values[0]
  }

  if (values.length === 2) {
    return `${values[0]} и ${values[1]}`
  }

  return `${values.slice(0, -1).join(', ')} и ${values[values.length - 1]}`
}

function getPurposeTitle(value: string) {
  const purposeMap: Record<string, string> = {
    'Финишное выравнивание': 'для финишного выравнивания',
    'Шпаклевание стен': 'для шпаклевания стен',
    'Фасадные работы': 'для фасадных работ',
    'Механизированное нанесение': 'для механизированного нанесения',
    'Внутренние углы': 'для внутренних углов',
    'Наружные углы': 'для наружных углов',
    'Декоративная отделка': 'для декоративной отделки',
  }

  return purposeMap[value] ?? `для ${value.toLowerCase()}`
}

function getCatalogTitle(selectedFilters: Record<string, string[]>) {
  const toolTypes = selectedFilters.toolType ?? []
  const toolType = toolTypes[0]
  const brands = selectedFilters.brand ?? []
  const brand = brands[0]
  const availabilityValues = selectedFilters.availability ?? []
  const availability = availabilityValues[0]
  const purposes = selectedFilters.purpose ?? []
  const purpose = purposes[0]
  const hasSelectedParams = Boolean(toolType || brand || availability || purpose)
  const brandsTitle = joinTitleParts(brands)
  const brandPrefix = brands.length > 1 ? 'брендов' : 'бренда'
  const purposesTitle = joinTitleParts(purposes.map((value) => getPurposeTitle(value)))

  if (!toolType && !brand && availabilityValues.length > 0) {
    return `Товары ${joinTitleParts(availabilityValues.map((value) => value.toLowerCase()))}`
  }

  if (!toolType && brands.length > 0 && !availability && purposes.length === 0) {
    return `Товары ${brandPrefix} ${brandsTitle}`
  }

  if (!toolType && !brand && !availability && purposes.length > 0) {
    return `Товары ${purposesTitle}`
  }

  const parts: string[] = []

  if (toolTypes.length > 0) {
    parts.push(joinTitleParts(toolTypes.map((value) => getToolTypeTitle(value))))
  } else if (!hasSelectedParams) {
    parts.push(catalogPageContent.title)
  } else {
    parts.push('товары')
  }

  if (brands.length > 0) {
    parts.push(`${brandPrefix} ${brandsTitle}`)
  }

  if (purposes.length > 0) {
    parts.push(purposesTitle)
  }

  if (availabilityValues.length > 0) {
    parts.push(joinTitleParts(availabilityValues.map((value) => value.toLowerCase())))
  }

  return toTitleCase(parts.join(' '))
}

export function CatalogPage({
  favorites,
  cart,
  searchQuery,
  onToggleFavorite,
  onAddToCart,
  onRemoveFromCart,
}: CatalogPageProps) {
  const [activeTab, setActiveTab] = useState(catalogPageContent.tabs[0])
  const [sortValue, setSortValue] = useState(catalogPageContent.sortOptions[0])
  const [selectedFilters, setSelectedFilters] = useState<Record<string, string[]>>({})
  const [currentPage, setCurrentPage] = useState(1)
  const [currentPrice, setCurrentPrice] = useState(getDefaultPriceRange())
  const [selectedProduct, setSelectedProduct] = useState<CatalogProductItem | null>(null)

  const defaultPriceRange = useMemo(() => getDefaultPriceRange(), [])
  const normalizedQuery = searchQuery.trim().toLowerCase()
  const dynamicTitle = useMemo(() => getCatalogTitle(selectedFilters), [selectedFilters])

  useEffect(() => {
    setCurrentPage(1)
  }, [activeTab, sortValue, selectedFilters, currentPrice, normalizedQuery])

  const filteredProducts = useMemo(() => {
    const products = catalogPageContent.products.filter((product) => {
      const meta = catalogProductMeta[product.id]
      const price = parsePrice(product.price)
      const matchesSearch =
        !normalizedQuery ||
        [product.title, product.badge ?? '', meta.brand, meta.purpose, meta.toolType]
          .join(' ')
          .toLowerCase()
          .includes(normalizedQuery)

      const matchesFilters = Object.entries(selectedFilters).every(([groupId, values]) => {
        if (!values.length) {
          return true
        }

        if (groupId === 'brand') {
          return values.includes(meta.brand)
        }

        if (groupId === 'availability') {
          return values.includes(meta.availability)
        }

        if (groupId === 'purpose') {
          return values.includes(meta.purpose)
        }

        if (groupId === 'toolType') {
          return values.includes(meta.toolType)
        }

        return true
      })

      return (
        matchesSearch &&
        matchesTab(product, activeTab) &&
        matchesFilters &&
        price >= currentPrice.min &&
        price <= currentPrice.max
      )
    })

    if (sortValue === 'Сначала дешевле') {
      return [...products].sort((left, right) => parsePrice(left.price) - parsePrice(right.price))
    }

    if (sortValue === 'Сначала дороже') {
      return [...products].sort((left, right) => parsePrice(right.price) - parsePrice(left.price))
    }

    if (sortValue === 'По названию') {
      return [...products].sort((left, right) => left.title.localeCompare(right.title, 'ru'))
    }

    return products
  }, [activeTab, currentPrice, normalizedQuery, selectedFilters, sortValue])

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / PAGE_SIZE))
  const pagedProducts = filteredProducts.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  )

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages)
    }
  }, [currentPage, totalPages])

  const handleToggleOption = (groupId: string, value: string) => {
    setSelectedFilters((current) => {
      const groupValues = current[groupId] ?? []
      const nextValues = groupValues.includes(value)
        ? groupValues.filter((item) => item !== value)
        : [...groupValues, value]

      return {
        ...current,
        [groupId]: nextValues,
      }
    })
  }

  const handleResetGroup = (groupId: string) => {
    if (groupId === 'price') {
      setCurrentPrice(defaultPriceRange)
      return
    }

    setSelectedFilters((current) => ({
      ...current,
      [groupId]: [],
    }))
  }

  const selectedProductData = selectedProduct
    ? buildProductModalData(selectedProduct, favorites.includes(Number(selectedProduct.id)))
    : null

  const handleAddModalProductToCart = (productId: string, quantity: number) => {
    Array.from({ length: quantity }).forEach(() => onAddToCart(Number(productId)))
    setSelectedProduct(null)
  }

  const handleAddBundleToCart = (productIds: string[]) => {
    productIds.forEach((productId) => {
      const numericId = Number(productId)

      if (Number.isNaN(numericId)) {
        return
      }

      onAddToCart(numericId)
    })
  }

  return (
    <main className="catalog-page">
      <div className="catalog-page__container">
        <CatalogToolbar
          title={dynamicTitle}
          sortLabel="Сортировка:"
          sortOptions={catalogPageContent.sortOptions}
          sortValue={sortValue}
          onSortChange={setSortValue}
        />

        <CatalogTabs tabs={catalogPageContent.tabs} activeTab={activeTab} onChange={setActiveTab} />

        <CatalogLayout
          sidebar={
            <CatalogSidebar
              filters={catalogPageContent.filters}
              selectedFilters={selectedFilters}
              priceRange={defaultPriceRange}
              currentPrice={currentPrice}
              onPriceChange={setCurrentPrice}
              onToggleOption={handleToggleOption}
              onResetGroup={handleResetGroup}
            />
          }
          content={
            <>
              <CatalogGrid
                products={pagedProducts}
                favorites={favorites}
                cart={cart}
                onToggleFavorite={onToggleFavorite}
                onAddToCart={onAddToCart}
                onRemoveFromCart={onRemoveFromCart}
                onSelectProduct={setSelectedProduct}
              />
              <CatalogPagination
                currentPage={currentPage}
                totalPages={totalPages}
                onChange={setCurrentPage}
              />
            </>
          }
        />
      </div>

      {selectedProductData ? (
        <ProductModal
          product={selectedProductData}
          quantityInCart={cart[Number(selectedProductData.id)] ?? 0}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={handleAddModalProductToCart}
          onToggleFavorite={(productId) => onToggleFavorite(Number(productId))}
          onAddBundleToCart={handleAddBundleToCart}
        />
      ) : null}

    </main>
  )
}

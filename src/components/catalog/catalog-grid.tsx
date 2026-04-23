import { CatalogProductCard } from '../ui/catalog-product-card'
import type { CatalogProductItem } from '../../types/catalog'
import './catalog-grid.css'

type CatalogGridProps = {
  products: CatalogProductItem[]
  favorites: number[]
  cart: Record<number, number>
  onToggleFavorite: (productId: number) => void
  onAddToCart: (productId: number) => void
  onRemoveFromCart: (productId: number) => void
  onSelectProduct: (product: CatalogProductItem) => void
}

export function CatalogGrid({
  products,
  favorites,
  cart,
  onToggleFavorite,
  onAddToCart,
  onRemoveFromCart,
  onSelectProduct,
}: CatalogGridProps) {
  if (products.length === 0) {
    return (
      <div className="catalog-grid__empty">
        <strong>По текущим параметрам ничего не найдено.</strong>
        <p>Попробуйте изменить диапазон цены, снять часть фильтров или переключить быстрый таб.</p>
      </div>
    )
  }

  return (
    <div className="catalog-grid">
      {products.map((product) => {
        const productId = Number(product.id)

        return (
          <CatalogProductCard
            key={product.id}
            item={product}
            isFavorite={favorites.includes(productId)}
            quantity={cart[productId] ?? 0}
            onToggleFavorite={(value) => onToggleFavorite(Number(value))}
            onAddToCart={(value) => onAddToCart(Number(value))}
            onRemoveFromCart={(value) => onRemoveFromCart(Number(value))}
            onSelect={onSelectProduct}
          />
        )
      })}
    </div>
  )
}

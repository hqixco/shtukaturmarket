import type { ProductItem } from '../../types/storefront'
import { ProductCard } from '../ui/product-card'
import './products-section.css'

type ProductsSectionProps = {
  title: string
  description: string
  products: ProductItem[]
  favorites: number[]
  cart: Record<number, number>
  onToggleFavorite: (productId: number) => void
  onAddToCart: (productId: number) => void
  onRemoveFromCart: (productId: number) => void
  onSelectProduct?: (product: ProductItem) => void
}

export function ProductsSection({
  title: _title,
  description: _description,
  products,
  favorites,
  cart,
  onToggleFavorite,
  onAddToCart,
  onRemoveFromCart,
  onSelectProduct,
}: ProductsSectionProps) {
  return (
    <section className="products-section" id="products">
      <div className="container">
        <div className="products-section__header">
          <h2 className="products-section__title">Популярные товары</h2>
          <a className="products-section__link" href="#catalog">
            Смотреть все
            <span aria-hidden="true">→</span>
          </a>
        </div>

        <div className="products-section__grid">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              item={product}
              isFavorite={favorites.includes(product.id)}
              quantity={cart[product.id] ?? 0}
              onToggleFavorite={onToggleFavorite}
              onAddToCart={onAddToCart}
              onRemoveFromCart={onRemoveFromCart}
              onSelect={onSelectProduct}
            />
          ))}
        </div>

        {products.length === 0 ? (
          <div className="products-section__empty">
            <strong>По вашему запросу ничего не найдено.</strong>
            <p>Попробуйте убрать часть запроса или перейти к категориям выше.</p>
          </div>
        ) : null}
      </div>
    </section>
  )
}

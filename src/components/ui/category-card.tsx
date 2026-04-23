import type { CategoryItem } from '../../types/storefront'

type CategoryCardProps = {
  item: CategoryItem
  onSelect?: (item: CategoryItem) => void
}

export function CategoryCard({ item, onSelect }: CategoryCardProps) {
  return (
    <a
      className="category-card"
      href="#catalog"
      onClick={() => onSelect?.(item)}
      aria-label={`Открыть категорию ${item.title}`}
    >
      <div className="category-card__media">
        <img className="category-card__image" src={item.image} alt={item.title} />
      </div>

      <div className="category-card__body">
        <h3 className="category-card__title">{item.title}</h3>
        <p className="category-card__count">{item.productCount} товаров</p>
      </div>
    </a>
  )
}

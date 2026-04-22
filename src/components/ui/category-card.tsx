import type { CategoryItem } from '../../types/storefront'

type CategoryCardProps = {
  item: CategoryItem
}

export function CategoryCard({ item }: CategoryCardProps) {
  return (
    <article className="category-card">
      <div className="category-card__media">
        <img className="category-card__image" src={item.image} alt={item.title} />
      </div>

      <div className="category-card__body">
        <h3 className="category-card__title">{item.title}</h3>
        <p className="category-card__count">{item.productCount} товаров</p>
      </div>
    </article>
  )
}

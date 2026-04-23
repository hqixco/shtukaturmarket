import type { CategoryItem } from '../../types/storefront'
import { CategoryCard } from '../ui/category-card'
import './categories-section.css'

type CategoriesSectionProps = {
  categories: CategoryItem[]
  onSelectCategory?: (item: CategoryItem) => void
}

export function CategoriesSection({ categories, onSelectCategory }: CategoriesSectionProps) {
  return (
    <section className="categories-section" id="categories">
      <div className="container">
        <h2 className="categories-section__title">Категории</h2>
        <div className="categories-section__grid">
          {categories.map((category) => (
            <CategoryCard item={category} key={category.id} onSelect={onSelectCategory} />
          ))}
        </div>
      </div>
    </section>
  )
}

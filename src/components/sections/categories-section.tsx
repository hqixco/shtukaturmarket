import type { CategoryItem } from '../../types/storefront'
import { CategoryCard } from '../ui/category-card'
import './categories-section.css'

type CategoriesSectionProps = {
  categories: CategoryItem[]
}

export function CategoriesSection({ categories }: CategoriesSectionProps) {
  return (
    <section className="categories-section" id="categories">
      <div className="container">
        <h2 className="categories-section__title">Категории</h2>
        <div className="categories-section__grid">
          {categories.map((category) => (
            <CategoryCard item={category} key={category.id} />
          ))}
        </div>
      </div>
    </section>
  )
}

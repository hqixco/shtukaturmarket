type CategoryNavProps = {
  items: string[]
}

export function CategoryNav({ items }: CategoryNavProps) {
  return (
    <nav className="category-nav categoryNav">
      <div className="container category-nav-inner categoryNav__inner" aria-label="Категории">
        {items.map((item) => (
          <a
            className={
              item === 'Акции'
                ? 'categoryNav__link categoryNav__link--accent'
                : 'categoryNav__link'
            }
            key={item}
            href="#categories"
          >
            {item}
          </a>
        ))}
      </div>
    </nav>
  )
}

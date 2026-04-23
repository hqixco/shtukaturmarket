type CategoryNavProps = {
  items: string[]
  currentView: 'home' | 'catalog'
  activeItem?: string
  onSelectItem?: (value: string) => void
}

export function CategoryNav({ items, currentView, activeItem, onSelectItem }: CategoryNavProps) {
  return (
    <nav className="category-nav categoryNav">
      <div className="container category-nav-inner categoryNav__inner" aria-label="Категории">
        {items.map((item, index) => (
          <a
            className={[
              'categoryNav__link',
              index === items.length - 1 ? 'categoryNav__link--accent' : '',
              activeItem === item ? 'categoryNav__link--active' : '',
            ]
              .filter(Boolean)
              .join(' ')}
            key={item}
            href={currentView === 'catalog' ? '#catalog' : '#categories'}
            onClick={() => onSelectItem?.(item)}
          >
            {item}
          </a>
        ))}
      </div>
    </nav>
  )
}

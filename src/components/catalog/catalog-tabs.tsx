import './catalog-tabs.css'

type CatalogTabsProps = {
  tabs: string[]
  activeTab: string
  onChange: (value: string) => void
}

export function CatalogTabs({ tabs, activeTab, onChange }: CatalogTabsProps) {
  return (
    <div className="catalog-tabs" aria-label="Быстрые фильтры">
      {tabs.map((tab) => (
        <button
          type="button"
          key={tab}
          className={tab === activeTab ? 'catalog-tabs__tab is-active' : 'catalog-tabs__tab'}
          onClick={() => onChange(tab)}
        >
          {tab}
        </button>
      ))}
    </div>
  )
}

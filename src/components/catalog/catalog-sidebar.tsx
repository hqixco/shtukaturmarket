import { useMemo, useState } from 'react'
import type { CatalogFilterGroup } from '../../types/catalog'
import { FilterSectionCard } from './filter-section-card'
import './catalog-sidebar.css'

type CatalogSidebarProps = {
  filters: CatalogFilterGroup[]
  selectedFilters: Record<string, string[]>
  priceRange: { min: number; max: number }
  currentPrice: { min: number; max: number }
  onPriceChange: (value: { min: number; max: number }) => void
  onToggleOption: (groupId: string, value: string) => void
  onResetGroup: (groupId: string) => void
}

function getTrackStyle(currentPrice: { min: number; max: number }, priceRange: { min: number; max: number }) {
  const total = priceRange.max - priceRange.min || 1
  const left = ((currentPrice.min - priceRange.min) / total) * 100
  const right = ((currentPrice.max - priceRange.min) / total) * 100

  return {
    background: `linear-gradient(to right, #ececec 0%, #ececec ${left}%, #ff6a00 ${left}%, #ff6a00 ${right}%, #ececec ${right}%, #ececec 100%)`,
  }
}

export function CatalogSidebar({
  filters,
  selectedFilters,
  priceRange,
  currentPrice,
  onPriceChange,
  onToggleOption,
  onResetGroup,
}: CatalogSidebarProps) {
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>({})

  const trackStyle = useMemo(
    () => getTrackStyle(currentPrice, priceRange),
    [currentPrice, priceRange],
  )

  return (
    <aside className="catalog-sidebar">
      {filters.map((group) => {
        if (group.type === 'range') {
          return (
            <FilterSectionCard
              key={group.id}
              title={group.title}
              actionLabel="Сбросить"
              onActionClick={() => onResetGroup(group.id)}
            >
              <div className="catalog-sidebar__price-inputs">
                <input
                  type="number"
                  value={currentPrice.min}
                  onChange={(event) =>
                    onPriceChange({
                      min: Math.min(Number(event.target.value), currentPrice.max),
                      max: currentPrice.max,
                    })
                  }
                />
                <input
                  type="number"
                  value={currentPrice.max}
                  onChange={(event) =>
                    onPriceChange({
                      min: currentPrice.min,
                      max: Math.max(Number(event.target.value), currentPrice.min),
                    })
                  }
                />
              </div>

              <div className="catalog-sidebar__range">
                <div className="catalog-sidebar__range-track" style={trackStyle} />
                <input
                  type="range"
                  min={priceRange.min}
                  max={priceRange.max}
                  value={currentPrice.min}
                  onChange={(event) =>
                    onPriceChange({
                      min: Math.min(Number(event.target.value), currentPrice.max),
                      max: currentPrice.max,
                    })
                  }
                />
                <input
                  type="range"
                  min={priceRange.min}
                  max={priceRange.max}
                  value={currentPrice.max}
                  onChange={(event) =>
                    onPriceChange({
                      min: currentPrice.min,
                      max: Math.max(Number(event.target.value), currentPrice.min),
                    })
                  }
                />
              </div>

              <div className="catalog-sidebar__range-meta">
                <span>от {priceRange.min}</span>
                <span>до {priceRange.max}</span>
              </div>
            </FilterSectionCard>
          )
        }

        const visibleOptions = expandedGroups[group.id]
          ? group.options ?? []
          : (group.options ?? []).slice(0, 4)

        return (
          <FilterSectionCard
            key={group.id}
            title={group.title}
            actionLabel={selectedFilters[group.id]?.length ? 'Сбросить' : undefined}
            onActionClick={() => onResetGroup(group.id)}
          >
            <div className="catalog-sidebar__options">
              {visibleOptions.map((option) => {
                const isChecked = selectedFilters[group.id]?.includes(option.label) ?? false

                return (
                  <label className="catalog-sidebar__option" key={option.label}>
                    <span className="catalog-sidebar__option-main">
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => onToggleOption(group.id, option.label)}
                      />
                      <span>{option.label}</span>
                    </span>
                    <span className="catalog-sidebar__count">{option.count}</span>
                  </label>
                )
              })}
            </div>

            {(group.options?.length ?? 0) > 4 ? (
              <button
                type="button"
                className="catalog-sidebar__more"
                onClick={() =>
                  setExpandedGroups((current) => ({
                    ...current,
                    [group.id]: !current[group.id],
                  }))
                }
              >
                {expandedGroups[group.id] ? 'Свернуть' : 'Показать ещё'}
              </button>
            ) : null}
          </FilterSectionCard>
        )
      })}
    </aside>
  )
}

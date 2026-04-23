import './catalog-toolbar.css'

type CatalogToolbarProps = {
  title: string
  sortLabel: string
  sortOptions: string[]
  sortValue: string
  onSortChange: (value: string) => void
}

export function CatalogToolbar({
  title,
  sortLabel,
  sortOptions,
  sortValue,
  onSortChange,
}: CatalogToolbarProps) {
  return (
    <div className="catalog-toolbar">
      <h1>{title}</h1>
      <label className="catalog-toolbar__sort">
        <span>{sortLabel}</span>
        <select value={sortValue} onChange={(event) => onSortChange(event.target.value)}>
          {sortOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </label>
    </div>
  )
}

import type { ReactNode } from 'react'
import './catalog-layout.css'

type CatalogLayoutProps = {
  sidebar: ReactNode
  content: ReactNode
}

export function CatalogLayout({ sidebar, content }: CatalogLayoutProps) {
  return (
    <div className="catalog-layout">
      <div className="catalog-layout__sidebar">{sidebar}</div>
      <div className="catalog-layout__content">{content}</div>
    </div>
  )
}

import type { CartItem } from '../../types/cart'
import type { CheckoutSuccessData } from '../../types/checkout'
import { CheckoutSummarySidebar } from './checkout-summary-sidebar'
import { CheckoutSuccessCard } from './checkout-success-card'
import './checkout-success-page.css'

type CheckoutSuccessPageProps = {
  data: CheckoutSuccessData
  items: CartItem[]
  onBackToCatalog: () => void
}

export function CheckoutSuccessPage({
  data,
  items,
  onBackToCatalog,
}: CheckoutSuccessPageProps) {
  return (
    <main className="checkout-success-page">
      <div className="checkout-success-page__container">
        <div className="checkout-success-page__layout">
          <CheckoutSuccessCard
            data={data}
            onPay={() => undefined}
            onBackToCatalog={onBackToCatalog}
          />

          <CheckoutSummarySidebar items={items} variant="success" />
        </div>
      </div>
    </main>
  )
}

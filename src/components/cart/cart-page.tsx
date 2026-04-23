import { cartBenefits, cartSummaryBenefits, cartUpsellItems } from '../../data/cart'
import type { CartItem, UpsellItem } from '../../types/cart'
import { CartBenefitsStrip } from './cart-benefits-strip'
import { CartItemsTable } from './cart-items-table'
import { CartStatusToast } from './cart-status-toast'
import { CartSummarySidebar } from './cart-summary-sidebar'
import { CartUpsellSection } from './cart-upsell-section'
import './cart-page.css'

type CartPageProps = {
  items: CartItem[]
  onIncrease: (itemId: string) => void
  onDecrease: (itemId: string) => void
  onRemove: (itemId: string) => void
  onContinueShopping: () => void
  onAddUpsell: (item: UpsellItem) => void
  onAddAllUpsells: (items: UpsellItem[]) => void
}

export function CartPage({
  items,
  onIncrease,
  onDecrease,
  onRemove,
  onContinueShopping,
  onAddUpsell,
  onAddAllUpsells,
}: CartPageProps) {
  const itemsCount = items.reduce((sum, item) => sum + item.quantity, 0)
  const productsPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const discount = itemsCount >= 3 ? 450 : 0
  const totalPrice = Math.max(0, productsPrice - discount)
  const summary = {
    productsLabel: `Товары (${itemsCount})`,
    productsPrice,
    deliveryLabel: 'Доставка',
    deliveryPriceText: 'Рассчитаем',
    discountLabel: 'Скидка',
    discountPriceText: discount > 0 ? `− ${discount.toLocaleString('ru-RU')} ₽` : '0 ₽',
    totalPrice,
  }

  return (
    <main className="cart-page">
      <div className="cart-page__container">
        <h1 className="cart-page__title">Корзина</h1>

        <div className="cart-page__layout">
          <div className="cart-page__main">
            <CartItemsTable
              items={items}
              itemsCount={itemsCount}
              onIncrease={onIncrease}
              onDecrease={onDecrease}
              onRemove={onRemove}
              onContinueShopping={onContinueShopping}
            />

            <CartUpsellSection
              items={cartUpsellItems}
              onAddItem={onAddUpsell}
              onAddAll={onAddAllUpsells}
            />

            <CartStatusToast title="Правило алюминиевое 2,5 м" />

            <CartBenefitsStrip items={cartBenefits} />
          </div>

          <CartSummarySidebar summary={summary} benefits={cartSummaryBenefits} />
        </div>
      </div>
    </main>
  )
}

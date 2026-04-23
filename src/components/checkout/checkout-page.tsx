import { useState } from 'react'
import type { CartItem } from '../../types/cart'
import type { CheckoutFormState } from '../../types/checkout'
import { CheckoutBenefitsStrip } from './checkout-benefits-strip'
import { CheckoutCheckboxes } from './checkout-checkboxes'
import { CheckoutContactSection } from './checkout-contact-section'
import { CheckoutDeliverySection } from './checkout-delivery-section'
import { CheckoutPaymentSection } from './checkout-payment-section'
import { CheckoutSummarySidebar } from './checkout-summary-sidebar'
import './checkout-page.css'

type CheckoutPageProps = {
  items: CartItem[]
  onBackToCart: () => void
  onSubmitSuccess: (formState: CheckoutFormState) => void
}

const initialFormState: CheckoutFormState = {
  contact: {
    name: '',
    phone: '',
    email: '',
  },
  deliveryType: 'delivery',
  city: '',
  street: '',
  house: '',
  office: '',
  deliveryDate: '',
  comment: '',
  paymentType: 'card',
  needManagerCall: true,
  acceptPrivacy: false,
}

export function CheckoutPage({ items, onBackToCart, onSubmitSuccess }: CheckoutPageProps) {
  const [formState, setFormState] = useState<CheckoutFormState>(initialFormState)

  const handleSubmit = () => {
    console.info('Checkout submit mock', formState)
    onSubmitSuccess(formState)
  }

  return (
    <main className="checkout-page">
      <div className="checkout-page__container">
        <h1 className="checkout-page__title">Оформление заказа</h1>

        <div className="checkout-page__layout">
          <div className="checkout-page__main">
            <CheckoutContactSection
              value={formState.contact}
              onChange={(contact) => setFormState((current) => ({ ...current, contact }))}
            />

            <CheckoutDeliverySection value={formState} onChange={setFormState} />

            <CheckoutPaymentSection
              value={formState.paymentType}
              onChange={(paymentType) =>
                setFormState((current) => ({ ...current, paymentType }))
              }
            />

            <CheckoutCheckboxes
              needManagerCall={formState.needManagerCall}
              acceptPrivacy={formState.acceptPrivacy}
              onNeedManagerCallChange={(needManagerCall) =>
                setFormState((current) => ({ ...current, needManagerCall }))
              }
              onAcceptPrivacyChange={(acceptPrivacy) =>
                setFormState((current) => ({ ...current, acceptPrivacy }))
              }
            />

            <CheckoutBenefitsStrip />
          </div>

          <CheckoutSummarySidebar
            items={items}
            onBackToCart={onBackToCart}
            onSubmit={handleSubmit}
          />
        </div>
      </div>
    </main>
  )
}

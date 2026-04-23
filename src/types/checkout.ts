export type CheckoutContactData = {
  name: string
  phone: string
  email: string
}

export type CheckoutDeliveryType = 'delivery' | 'pickup'
export type CheckoutPaymentType = 'card' | 'cash' | 'invoice'

export type CheckoutFormState = {
  contact: CheckoutContactData
  deliveryType: CheckoutDeliveryType
  city: string
  street: string
  house: string
  office: string
  deliveryDate: string
  comment: string
  paymentType: CheckoutPaymentType
  needManagerCall: boolean
  acceptPrivacy: boolean
}

export type CheckoutSuccessData = {
  orderNumber: string
  payableAmount: number
  paymentMethodLabel: string
  autoRedirectText: string
}

export type CheckoutSummaryItem = {
  id: string
  title: string
  image: string
  quantity: number
  totalPrice: number
}

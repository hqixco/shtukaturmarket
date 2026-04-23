export type CategoryItem = {
  id: string
  title: string
  productCount: number
  image: string
}

export type ProductItem = {
  id: number
  name: string
  category: string
  price: number
  oldPrice?: number
  badge?: string
  inStock: boolean
  availability: string
  visualLabel: string
  image?: string
}

export type FeatureItem = {
  id: number
  title: string
  description: string
  icon: string
}

export type AudienceCardItem = {
  id: string
  icon: string
  title: string
  description: string
}

export type AudienceBenefitItem = {
  id: string
  icon: string
  title: string
  description: string
  accent?: boolean
}

export type WhyUsItem = {
  id: string
  icon: string
  title: string
  description: string
}

export type BottomCtaContent = {
  title: string
  subtitle: string
  buttonLabel: string
  phone: string
  schedule: string
}

export type FooterLinkGroup = {
  title: string
  links: string[]
}

export type FooterSocialItem = {
  id: string
  label: string
}

export type FooterContent = {
  description: string
  socialItems: FooterSocialItem[]
  copyright: string
  groups: FooterLinkGroup[]
  phone: string
  email: string
  address: string
  legalLinks: string[]
}

export type BundleItem = {
  id: string
  title: string
  image: string
  bullets: string[]
  buttonLabel: string
  variant?: 'default' | 'promo'
  extraImage?: string
}

export type ContactInfo = {
  phone: string
  phoneLabel: string
  secondaryPhoneLabel?: string
  email: string
  address: string
  worktime: string
}

export type OrderItem = {
  id: string
  status: string
  details: string
}

export type StorefrontData = {
  topBar: {
    messages: string[]
    accountLabel: string
  }
  header: {
    brand: string
    tagline: string
    phoneText: string
    searchPlaceholder: string
  }
  categoryNav: string[]
  hero: {
    title: string
    description: string
    ctas: Array<{
      label: string
      href: string
      tone: 'primary' | 'secondary'
    }>
    quickBenefits: FeatureItem[]
    visualCards: Array<{
      title: string
      caption: string
      accent: string
    }>
    trustPoints: FeatureItem[]
  }
  categories: CategoryItem[]
  popularProducts: ProductItem[]
  catalogProducts: ProductItem[]
  audiences: AudienceCardItem[]
  benefits: AudienceBenefitItem[]
  whyUs: WhyUsItem[]
  bundles: BundleItem[]
  bottomCta: BottomCtaContent
  footer: FooterContent
  contacts: ContactInfo
  account: {
    orders: OrderItem[]
  }
}

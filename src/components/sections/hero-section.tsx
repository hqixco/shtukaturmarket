import heroProductsImage from '../../assets/hero-products.png'
import type { FeatureItem, StorefrontData } from '../../types/storefront'

type HeroSectionProps = {
  hero: StorefrontData['hero']
  quickBenefits: FeatureItem[]
  trustPoints: FeatureItem[]
}

function normalizeHeroBenefits(items: FeatureItem[]) {
  return items.map((item) =>
    item.id === 1
      ? {
          ...item,
          title: '100+ товаров в наличии',
          description: '',
        }
      : item.id === 2
        ? {
            ...item,
            title: 'Быстрая доставка по Москве и МО',
            description: '',
          }
        : item.id === 3
          ? {
              ...item,
              title: 'Подбор под задачи бригады',
              description: '',
            }
        : item,
  )
}

export function HeroSection({
  hero,
  quickBenefits,
  trustPoints,
}: HeroSectionProps) {
  const normalizedBenefits = normalizeHeroBenefits(quickBenefits)

  return (
    <section className="hero-section" id="hero">
      <div
        className="hero-shell"
        style={{
          backgroundImage: `url(${heroProductsImage})`,
        }}
      >
        <div className="hero-stage">
          <div className="container">
            <div className="hero-copy">
              <h1>{hero.title}</h1>
              <p className="hero-description">{hero.description}</p>

              <div className="hero-pills">
                {normalizedBenefits.map((item) => (
                  <article className="hero-pill" key={item.id}>
                    {item.id === 1 ? (
                      <img
                        className="hero-pill-icon-image"
                        src="/clock (1).svg"
                        alt=""
                        aria-hidden="true"
                      />
                    ) : item.id === 2 ? (
                      <img
                        className="hero-pill-icon-image"
                        src="/shipping-timed (1).svg"
                        alt=""
                        aria-hidden="true"
                      />
                    ) : item.id === 3 ? (
                      <img
                        className="hero-pill-icon-image"
                        src="/choose (1).svg"
                        alt=""
                        aria-hidden="true"
                      />
                    ) : (
                      <span>{item.icon}</span>
                    )}
                    <div>
                      <strong>{item.title}</strong>
                      {item.description ? <small>{item.description}</small> : null}
                    </div>
                  </article>
                ))}
              </div>

              <div className="hero-actions">
                {hero.ctas.map((cta) => (
                  <a
                    key={cta.label}
                    className={
                      cta.tone === 'primary'
                        ? 'button button-primary'
                        : 'button button-secondary'
                    }
                    href={cta.href}
                  >
                    {cta.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="hero-benefits-strip">
          <div className="container">
            <div className="hero-benefits-inner">
              {trustPoints.map((item) => (
                <article className="trust-card" key={item.id}>
                  {item.id === 4 ? (
                    <img
                      className="trust-card-icon-image"
                      src="/shipping-timed (1).svg"
                      alt=""
                      aria-hidden="true"
                    />
                  ) : item.id === 5 ? (
                    <img
                      className="trust-card-icon-image"
                      src="/catalog (1).svg"
                      alt=""
                      aria-hidden="true"
                    />
                  ) : item.id === 6 ? (
                    <img
                      className="trust-card-icon-image"
                      src="/build-alt (1).svg"
                      alt=""
                      aria-hidden="true"
                    />
                  ) : item.id === 7 ? (
                    <img
                      className="trust-card-icon-image"
                      src="/user-headset (1).svg"
                      alt=""
                      aria-hidden="true"
                    />
                  ) : (
                    <span>{item.icon}</span>
                  )}
                  <div>
                    <strong>
                      {item.title}
                      {item.description ? ` ${item.description}` : ''}
                    </strong>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

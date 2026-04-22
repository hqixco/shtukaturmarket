import type { BottomCtaContent } from '../../types/storefront'
import './bottom-cta-section.css'

type BottomCtaSectionProps = {
  content: BottomCtaContent
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7.75 4.75h2.5l1.25 3.5-1.75 1.5a14.1 14.1 0 0 0 4.5 4.5l1.5-1.75 3.5 1.25v2.5a1.25 1.25 0 0 1-1.25 1.25h-.75c-6.35 0-11.5-5.15-11.5-11.5v-.75A1.25 1.25 0 0 1 7.75 4.75Z" />
    </svg>
  )
}

function ClockIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 5.25v6l4 2.25" />
      <path d="M12 20.25a8.25 8.25 0 1 0 0-16.5 8.25 8.25 0 0 0 0 16.5Z" />
    </svg>
  )
}

export function BottomCtaSection({ content }: BottomCtaSectionProps) {
  return (
    <section className="bottom-cta-section">
      <div className="container">
        <div className="bottom-cta-section__bar">
          <div className="bottom-cta-section__copy">
            <h2 className="bottom-cta-section__title">{content.title}</h2>
            <p className="bottom-cta-section__subtitle">{content.subtitle}</p>
          </div>

          <div className="bottom-cta-section__action">
            <a className="bottom-cta-section__button" href={`tel:${content.phone.replace(/\D/g, '')}`}>
              {content.buttonLabel}
            </a>
          </div>

          <div className="bottom-cta-section__contacts">
            <div className="bottom-cta-section__contact-row">
              <span className="bottom-cta-section__contact-icon">
                <PhoneIcon />
              </span>
              <a className="bottom-cta-section__phone" href={`tel:${content.phone.replace(/\D/g, '')}`}>
                {content.phone}
              </a>
            </div>

            <div className="bottom-cta-section__contact-row">
              <span className="bottom-cta-section__contact-icon">
                <ClockIcon />
              </span>
              <span className="bottom-cta-section__schedule">{content.schedule}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

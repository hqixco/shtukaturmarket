import logoImage from '../../assets/logo-shtukaturmarket.png'
import maxLogoImage from '../../assets/Max_logo.svg'
import type { FooterContent } from '../../types/storefront'
import './footer.css'

type FooterProps = {
  content: FooterContent
}

function renderSocialIcon(id: string, label: string) {
  if (id === 'vk') {
    return (
      <svg
        className="site-footer__social-icon site-footer__social-icon--vk"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path
          fill="currentColor"
          d="M12.785 17.57c-5.982 0-9.395-4.102-9.537-10.928h3.01c.1 5.002 2.304 7.12 4.048 7.556V6.642h2.835v4.313c1.723-.185 3.53-2.151 4.14-4.313h2.835c-.468 2.664-2.428 4.63-3.823 5.44 1.395.657 3.63 2.379 4.482 5.488h-3.118c-.667-2.074-2.322-3.68-4.516-3.897v3.897h-.356Z"
        />
      </svg>
    )
  }

  if (id === 'max') {
    return (
      <img
        className="site-footer__social-icon site-footer__social-icon--image"
        src={maxLogoImage}
        alt=""
        aria-hidden="true"
      />
    )
  }

  return <span className="site-footer__social-fallback">{label.slice(0, 1)}</span>
}

export function Footer({ content }: FooterProps) {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__main">
          <div className="site-footer__brand">
            <a className="site-footer__brand-link" href="#hero">
              <img className="site-footer__logo" src={logoImage} alt="ШтукатурМаркет" />
            </a>

            <p className="site-footer__description">{content.description}</p>

            <div className="site-footer__socials">
              {content.socialItems.map((item) => (
                <a
                  className="site-footer__social"
                  href="#hero"
                  aria-label={item.label}
                  key={item.id}
                >
                  {renderSocialIcon(item.id, item.label)}
                </a>
              ))}
            </div>
          </div>

          {content.groups.map((group) => (
            <div className="site-footer__column" key={group.title}>
              <h3 className="site-footer__column-title">{group.title}</h3>
              <ul className="site-footer__nav">
                {group.links.map((link) => (
                  <li key={link}>
                    <a className="site-footer__link" href="#hero">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="site-footer__contacts">
            <h3 className="site-footer__column-title">Контакты</h3>
            <a className="site-footer__contact-link" href={`tel:${content.phone.replace(/\D/g, '')}`}>
              {content.phone}
            </a>
            <div className="site-footer__contact-email">
              <a className="site-footer__contact-link" href={`mailto:${content.email}`}>
                {content.email}
              </a>
            </div>
            <p className="site-footer__address">{content.address}</p>
          </div>
        </div>

        <div className="site-footer__legal">
          <p className="site-footer__copyright">{content.copyright}</p>
          <div className="site-footer__legal-links">
            {content.legalLinks.map((link) => (
              <a className="site-footer__legal-link" href="#hero" key={link}>
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

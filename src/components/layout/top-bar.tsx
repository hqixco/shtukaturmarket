import type { StorefrontData } from '../../types/storefront'

type TopBarProps = {
  content: StorefrontData['topBar']
}

export function TopBar({ content }: TopBarProps) {
  return (
    <div className="top-service-bar topBar">
      <div className="container top-service-inner topBar__inner">
        <div className="top-service-links topBar__left">
          {content.messages.map((message, index) => (
            <a className="topBar__link" href="#hero" key={message}>
              {index === 0 ? (
                <img
                  className="topBar__icon-image"
                  src="/shipping-timed.svg"
                  alt=""
                  aria-hidden="true"
                />
              ) : index === 1 ? (
                <img
                  className="topBar__icon-image"
                  src="/users-alt.svg"
                  alt=""
                  aria-hidden="true"
                />
              ) : (
                <span className="topBar__icon" aria-hidden="true">
                  •
                </span>
              )}
              <span>{message}</span>
            </a>
          ))}
        </div>
        <div className="top-service-meta topBar__right">
          <a className="topBar__link" href="tel:+74951254022">
            <img
              className="topBar__icon-image"
              src="/phone-flip (2).svg"
              alt=""
              aria-hidden="true"
            />
            <span>+7 (495) 125-40-22</span>
          </a>
          <a className="topBar__link" href="#commerce">
            <img
              className="topBar__icon-image"
              src="/user.svg"
              alt=""
              aria-hidden="true"
            />
            <span>{content.accountLabel}</span>
          </a>
        </div>
      </div>
    </div>
  )
}

type CheckoutCheckboxesProps = {
  needManagerCall: boolean
  acceptPrivacy: boolean
  onNeedManagerCallChange: (value: boolean) => void
  onAcceptPrivacyChange: (value: boolean) => void
}

export function CheckoutCheckboxes({
  needManagerCall,
  acceptPrivacy,
  onNeedManagerCallChange,
  onAcceptPrivacyChange,
}: CheckoutCheckboxesProps) {
  return (
    <div className="checkout-checkboxes">
      <label className="checkout-checkbox-row">
        <input
          type="checkbox"
          checked={needManagerCall}
          onChange={(event) => onNeedManagerCallChange(event.target.checked)}
        />
        <span className="checkout-checkbox">{needManagerCall ? '✓' : null}</span>
        Нужен звонок менеджера для подтверждения
      </label>

      <label className="checkout-checkbox-row">
        <input
          type="checkbox"
          checked={acceptPrivacy}
          onChange={(event) => onAcceptPrivacyChange(event.target.checked)}
        />
        <span className="checkout-checkbox">{acceptPrivacy ? '✓' : null}</span>
        <span>
          Я согласен с{' '}
          <a href="#privacy" onClick={(event) => event.preventDefault()}>
            политикой конфиденциальности
          </a>
        </span>
      </label>
    </div>
  )
}

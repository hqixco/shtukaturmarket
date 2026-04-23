type OneClickMiniCardProps = {
  onClose: () => void
}

export function OneClickMiniCard({ onClose }: OneClickMiniCardProps) {
  return (
    <div className="one-click-mini">
      <button
        type="button"
        className="one-click-mini__close"
        onClick={onClose}
        aria-label="Закрыть"
      >
        ×
      </button>
      <h2>Купить в 1 клик</h2>
      <p>Оставьте телефон, менеджер уточнит наличие и доставку.</p>
      <input type="tel" placeholder="+7 (___) ___-__-__" aria-label="Телефон" />
      <button type="button">Отправить</button>
      <small>Нажимая кнопку, вы соглашаетесь на обратный звонок.</small>
    </div>
  )
}

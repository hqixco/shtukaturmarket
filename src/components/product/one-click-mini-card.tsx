export function OneClickMiniCard() {
  return (
    <div className="one-click-mini">
      <h2>Купить в 1 клик</h2>
      <p>Оставьте телефон, менеджер уточнит наличие и доставку.</p>
      <input type="tel" placeholder="+7 (___) ___-__-__" aria-label="Телефон" />
      <button type="button">Отправить</button>
      <small>Нажимая кнопку, вы соглашаетесь на обратный звонок.</small>
    </div>
  )
}

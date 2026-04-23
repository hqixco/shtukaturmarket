export function OneClickCard() {
  return (
    <div className="one-click-card">
      <h3>Купить в 1 клик</h3>
      <p>Оставьте телефон, менеджер перезвонит и оформит заказ.</p>
      <input type="tel" placeholder="+7 (___) ___-__-__" aria-label="Телефон" />
      <button type="button">Жду звонка</button>
    </div>
  )
}

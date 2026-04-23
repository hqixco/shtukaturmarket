type CartStatusToastProps = {
  title: string
}

export function CartStatusToast({ title }: CartStatusToastProps) {
  return (
    <div className="cart-status-toast" role="status">
      <span aria-hidden="true">✓</span>
      Количество товара «{title}» обновлено
    </div>
  )
}

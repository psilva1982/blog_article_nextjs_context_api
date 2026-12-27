'use client'

import { useCartItems } from './cart-context'

export function CartBadge() {
  const items = useCartItems()
  const total = items.reduce((sum, item) => sum + item.quantity, 0)
  return <output aria-label="Itens no carrinho">{total}</output>
}

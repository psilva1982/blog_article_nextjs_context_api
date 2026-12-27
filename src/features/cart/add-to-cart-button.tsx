'use client'

import { useNotify } from '@/features/notifications/notification-context'
import { useCartActions } from './cart-context'

export function AddToCartButton({ id, name }: { id: string; name: string }) {
  const { addItem } = useCartActions()
  const notify = useNotify()

  function handleClick() {
    addItem({ id, name })
    notify(`${name} foi para o carrinho`)
  }

  return (
    <button type="button" onClick={handleClick}>
      Adicionar
    </button>
  )
}

import type { ReactNode } from 'react'
import { CartBadge } from '@/features/cart/cart-badge'
import { CartProvider } from '@/features/cart/cart-context'

export default function ShopLayout({ children }: { children: ReactNode }) {
  return (
    <CartProvider>
      <CartBadge />
      {children}
    </CartProvider>
  )
}

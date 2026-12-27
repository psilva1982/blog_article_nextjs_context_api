'use client'

import {
  createContext,
  useContext,
  useMemo,
  useReducer,
  type ReactNode,
} from 'react'

export type CartItem = { id: string; name: string; quantity: number }

type CartAction =
  | { type: 'added'; id: string; name: string }
  | { type: 'removed'; id: string }

type CartActions = {
  addItem: (product: { id: string; name: string }) => void
  removeItem: (id: string) => void
}

export function cartReducer(items: CartItem[], action: CartAction): CartItem[] {
  switch (action.type) {
    case 'added': {
      const exists = items.some((item) => item.id === action.id)
      if (!exists) {
        return [...items, { id: action.id, name: action.name, quantity: 1 }]
      }
      return items.map((item) =>
        item.id === action.id ? { ...item, quantity: item.quantity + 1 } : item,
      )
    }
    case 'removed':
      return items.filter((item) => item.id !== action.id)
  }
}

const CartItemsContext = createContext<CartItem[] | null>(null)
const CartActionsContext = createContext<CartActions | null>(null)

export function CartProvider({
  children,
  initialItems = [],
}: {
  children: ReactNode
  initialItems?: CartItem[]
}) {
  const [items, dispatch] = useReducer(cartReducer, initialItems)

  // dispatch has a stable identity, so this object is created only once
  const actions = useMemo<CartActions>(
    () => ({
      addItem: ({ id, name }) => dispatch({ type: 'added', id, name }),
      removeItem: (id) => dispatch({ type: 'removed', id }),
    }),
    [],
  )

  return (
    <CartActionsContext value={actions}>
      <CartItemsContext value={items}>{children}</CartItemsContext>
    </CartActionsContext>
  )
}

export function useCartItems() {
  const items = useContext(CartItemsContext)
  if (items === null) {
    throw new Error('useCartItems must be used within <CartProvider>')
  }
  return items
}

export function useCartActions() {
  const actions = useContext(CartActionsContext)
  if (actions === null) {
    throw new Error('useCartActions must be used within <CartProvider>')
  }
  return actions
}

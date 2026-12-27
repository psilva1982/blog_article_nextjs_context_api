import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test, vi } from 'vitest'
import { CartBadge } from './cart-badge'
import { CartProvider, cartReducer, useCartActions } from './cart-context'

// The reducer is a pure function: no React needed to test it
test('adding a repeated product increases its quantity', () => {
  const items = [{ id: 'coffee', name: 'Café', quantity: 1 }]
  const next = cartReducer(items, { type: 'added', id: 'coffee', name: 'Café' })
  expect(next).toEqual([{ id: 'coffee', name: 'Café', quantity: 2 }])
})

function AddCoffee() {
  const { addItem } = useCartActions()
  return (
    <button onClick={() => addItem({ id: 'coffee', name: 'Café' })}>Somar</button>
  )
}

test('the badge follows the cart', async () => {
  const user = userEvent.setup()
  render(
    <CartProvider initialItems={[{ id: 'book', name: 'Livro', quantity: 2 }]}>
      <CartBadge />
      <AddCoffee />
    </CartProvider>,
  )

  await user.click(screen.getByRole('button', { name: 'Somar' }))

  expect(screen.getByLabelText('Itens no carrinho').textContent).toBe('3')
})

test('without a Provider, the error says what is missing', () => {
  vi.spyOn(console, 'error').mockImplementation(() => {})
  expect(() => render(<CartBadge />)).toThrow('within <CartProvider>')
})

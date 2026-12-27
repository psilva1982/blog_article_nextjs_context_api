import { Suspense } from 'react'
import { AddToCartButton } from '@/features/cart/add-to-cart-button'
import { getProduct } from '@/features/products/get-product'

export default function ProductPage({ params }: PageProps<'/products/[id]'>) {
  return (
    <main>
      {/* params only exists at request time; Suspense unblocks the rest */}
      <Suspense fallback={<p>Carregando…</p>}>
        <Product params={params} />
      </Suspense>
    </main>
  )
}

async function Product({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const product = await getProduct(id)

  return (
    <>
      <h1>{product.name}</h1>
      <p>{product.description}</p>
      {/* The only interactive part, and it gets only what it uses */}
      <AddToCartButton id={product.id} name={product.name} />
    </>
  )
}

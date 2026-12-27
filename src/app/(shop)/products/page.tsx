import Link from 'next/link'
import { listProducts } from '@/features/products/get-product'

export default async function ProductsPage() {
  const products = await listProducts()

  return (
    <main>
      <h1>Produtos</h1>
      <ul>
        {products.map((product) => (
          <li key={product.id}>
            <Link href={`/products/${product.id}`}>{product.name}</Link>
          </li>
        ))}
      </ul>
    </main>
  )
}

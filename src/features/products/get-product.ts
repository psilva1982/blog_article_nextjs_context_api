export type Product = { id: string; name: string; description: string }

// Stands in for a database table
const products: Product[] = [
  { id: '1', name: 'Café', description: 'Torrado na semana passada.' },
  { id: '2', name: 'Livro', description: 'Duzentas páginas e nenhum spoiler.' },
]

export async function listProducts(): Promise<Product[]> {
  'use cache'
  return products
}

export async function getProduct(id: string): Promise<Product> {
  'use cache'
  const product = products.find((item) => item.id === id)
  if (!product) throw new Error(`Product not found: ${id}`)
  return product
}

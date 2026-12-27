import { Sparkline } from '@/features/theme/sparkline'

const sales = [3, 7, 4, 9, 6, 12, 10]

export default function HomePage() {
  return (
    <main>
      <h1>Painel</h1>
      <Sparkline points={sales} label="Vendas da semana" />
    </main>
  )
}

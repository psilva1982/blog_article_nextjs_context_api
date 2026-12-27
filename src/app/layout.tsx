import { ThemeProvider } from '@/features/theme/theme-context'
import { ThemeToggle } from '@/features/theme/theme-toggle'
import './globals.css'

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="pt-BR">
      <body>
        <ThemeProvider>
          <header>
            <ThemeToggle />
          </header>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}

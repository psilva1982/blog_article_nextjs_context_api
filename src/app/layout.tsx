import type { Metadata } from 'next'
import { themeScript } from '@/features/theme/theme'
import { ThemeProvider } from '@/features/theme/theme-context'
import { ThemeToggle } from '@/features/theme/theme-toggle'
import './globals.css'

export const metadata: Metadata = { title: 'Painel' }

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    // The script changes data-theme before hydration, so a mismatch is expected
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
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

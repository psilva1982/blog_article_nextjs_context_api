import type { Metadata } from 'next'
import { Suspense } from 'react'
import { getCurrentUser } from '@/features/auth/get-current-user'
import { UserBadge } from '@/features/auth/user-badge'
import { themeScript } from '@/features/theme/theme'
import { ThemeToggle } from '@/features/theme/theme-toggle'
import { AppProviders } from '@/providers/app-providers'
import './globals.css'

export const metadata: Metadata = { title: 'Painel' }

export default function RootLayout({ children }: LayoutProps<'/'>) {
  // No await: the promise moves on and the layout does not wait for it
  const userPromise = getCurrentUser()

  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <AppProviders userPromise={userPromise}>
          <header>
            <ThemeToggle />
            <Suspense fallback={<span>…</span>}>
              <UserBadge />
            </Suspense>
          </header>
          {children}
        </AppProviders>
      </body>
    </html>
  )
}

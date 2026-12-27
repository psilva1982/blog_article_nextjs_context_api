'use client'

import type { ReactNode } from 'react'
import { AuthProvider } from '@/features/auth/auth-context'
import type { User } from '@/features/auth/get-current-user'
import { NotificationProvider } from '@/features/notifications/notification-context'
import { ThemeProvider } from '@/features/theme/theme-context'

type AppProvidersProps = {
  userPromise: Promise<User | null>
  children: ReactNode
}

export function AppProviders({ userPromise, children }: AppProvidersProps) {
  return (
    <ThemeProvider>
      <AuthProvider userPromise={userPromise}>
        <NotificationProvider>{children}</NotificationProvider>
      </AuthProvider>
    </ThemeProvider>
  )
}

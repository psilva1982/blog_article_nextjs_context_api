'use client'

import { createContext, use, type ReactNode } from 'react'
import type { User } from './get-current-user'

const AuthContext = createContext<Promise<User | null> | null>(null)

export function AuthProvider({
  userPromise,
  children,
}: {
  userPromise: Promise<User | null>
  children: ReactNode
}) {
  return <AuthContext value={userPromise}>{children}</AuthContext>
}

export function useCurrentUser() {
  const userPromise = use(AuthContext) // reads the context
  if (userPromise === null) {
    throw new Error('useCurrentUser must be used within <AuthProvider>')
  }
  return use(userPromise) // suspends until the promise resolves
}

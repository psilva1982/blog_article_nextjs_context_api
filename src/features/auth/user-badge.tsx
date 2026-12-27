'use client'

import { useCurrentUser } from './auth-context'

export function UserBadge() {
  const user = useCurrentUser()
  return <span>{user ? `Olá, ${user.name}` : 'Entrar'}</span>
}

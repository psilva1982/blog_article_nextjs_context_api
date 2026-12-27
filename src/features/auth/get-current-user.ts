import 'server-only'
import { cache } from 'react'
import { cookies } from 'next/headers'

export type User = { id: string; name: string }

// cache() dedupes: ten components call it, one read happens per request
export const getCurrentUser = cache(async (): Promise<User | null> => {
  const session = (await cookies()).get('session')?.value
  if (!session) return null

  // Return only what the UI needs: this ends up in the browser.
  return findUserBySession(session)
})

// Replace with a query to your database or identity provider
async function findUserBySession(session: string): Promise<User | null> {
  return session === 'demo' ? { id: '1', name: 'Ada' } : null
}

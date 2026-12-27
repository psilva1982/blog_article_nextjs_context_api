'use client'

import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from 'react'

type Notification = { id: string; message: string }
type Notify = (message: string) => void

const NotifyContext = createContext<Notify | null>(null)

export function NotificationProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Notification[]>([])

  const notify = useCallback<Notify>((message) => {
    const id = crypto.randomUUID()
    setItems((current) => [...current, { id, message }])
    setTimeout(() => {
      setItems((current) => current.filter((item) => item.id !== id))
    }, 4000)
  }, [])

  return (
    <NotifyContext value={notify}>
      {children}
      {/* The list is rendered right here: nobody outside needs it */}
      <ul role="status">
        {items.map((item) => (
          <li key={item.id}>{item.message}</li>
        ))}
      </ul>
    </NotifyContext>
  )
}

export function useNotify() {
  const notify = useContext(NotifyContext)
  if (notify === null) {
    throw new Error('useNotify must be used within <NotificationProvider>')
  }
  return notify
}

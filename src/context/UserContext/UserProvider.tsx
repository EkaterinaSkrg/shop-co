import { useUser } from '../../hooks/useUser.ts'
import { UserContext } from './UserContext.ts'
import type { ReactNode } from 'react'

type UserProviderProps = {
  children: ReactNode
}

export const UserProvider = (props: UserProviderProps) => {
  const { children } = props

  const { user, isLoading, error } = useUser()

  return (
    <UserContext.Provider value={{ user, isLoading, error }}>
      {children}
    </UserContext.Provider>
  )
}

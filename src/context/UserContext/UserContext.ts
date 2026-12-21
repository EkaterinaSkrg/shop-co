import { createContext } from 'react'
import type { User } from '../../types/User.ts'

type UserProviderValue = {
  user: User | null
  isLoading: boolean
  error: string | null
}

export const UserContext = createContext<UserProviderValue | null>(null)

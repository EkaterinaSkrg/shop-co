import { useState } from 'react'
import type { User } from '../types/User.ts'

export const useUser = () => {
  const [user, setUser] = useState<User | null>({
    id: 1,
    firstName: 'Anna',
    lastName: 'Wilson',
    email: 'example@gmail.com',
    phone: '+7 967 364 37 46',
    discountPercent: 10,
  })
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  return { user, isLoading, error }
}

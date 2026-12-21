import { useContext } from 'react'
import { UserContext } from './UserContext.ts'

export const useUserProvider = () => {
  const context = useContext(UserContext)

  if (context === null) {
    throw new Error('Компонент должен находиться внутри UserProvider.Provider')
  }

  return context
}

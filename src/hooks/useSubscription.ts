import { useState } from 'react'

type Status = 'idle' | 'loading' | 'success' | 'error'

export const useSubscription = () => {
  const [status, setStatus] = useState<Status>('idle')

  const subscribe = async (email: string): Promise<void> => {
    await new Promise<void>((resolve) => {
      setTimeout(resolve, 1000)
    })

    console.log('Демонстрационная подписка:', email)
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (status === 'loading') return

    try {
      const formData = new FormData(event.currentTarget)
      const email = String(formData.get('email') ?? '').trim()

      setStatus('loading')
      await subscribe(email)

      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  return { handleSubmit, status }
}

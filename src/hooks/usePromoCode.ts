import { useState, type SubmitEvent } from 'react'

type PromoCode = {
  code: string
  discountPercent: number
}

const promoCode: PromoCode = {
  code: 'SHOP10',
  discountPercent: 10,
}

export const usePromoCode = () => {
  const [appliedCode, setAppliedCode] = useState<PromoCode | null>(null)
  const [isError, setIsError] = useState(false)

  const handleGetEnteredCode = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const enteredPromoCode = formData.get('promoCode')

    if (typeof enteredPromoCode !== 'string') {
      setIsError(true)
      return
    }

    const value = enteredPromoCode.trim().toUpperCase()

    if (value !== promoCode.code) {
      setIsError(true)
      return
    }

    setIsError(false)
    setAppliedCode(promoCode)
    event.currentTarget.reset()
  }

  const handleRemovePromoCode = () => {
    setAppliedCode(null)
    setIsError(false)
  }

  return { appliedCode, isError, handleGetEnteredCode, handleRemovePromoCode }
}

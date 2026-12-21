import { useCallback, useEffect, useRef, useState } from 'react'

export const useMobileMenuDialog = () => {
  const [isOpen, setIsOpen] = useState(false)
  const dialogRef = useRef<HTMLDialogElement | null>(null)

  const open = () => setIsOpen(true)
  const close = useCallback(() => {
    setIsOpen(false)
  }, [])

  const handleBackdropClick = (event: React.MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) {
      close()
    }
  }

  useEffect(() => {
    if (isOpen) {
      dialogRef.current?.showModal()
    } else {
      dialogRef.current?.close()
    }
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) return

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = prevOverflow
    }
  }, [isOpen])

  useEffect(() => {
    const media = window.matchMedia('(width > 767px)')
    const handleChange = () => {
      if (media.matches) close()
    }

    handleChange()
    media.addEventListener('change', handleChange)

    return () => {
      media.removeEventListener('change', handleChange)
    }
  }, [close])

  return { open, close, dialogRef, handleBackdropClick }
}

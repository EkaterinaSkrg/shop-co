import { useCallback, useEffect, useRef, useState } from 'react'
import type { MouseEvent } from 'react'

const desktopQuery = '(width > 1023px)'

export const useCatalogFiltersDialog = (isCatalogReady: boolean) => {
  const dialogRef = useRef<HTMLDialogElement | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const open = () => {
    const dialog = dialogRef.current
    if (!dialog || dialog.open || window.matchMedia(desktopQuery).matches)
      return

    dialog.showModal()
    setIsModalOpen(true)
  }

  const close = useCallback(() => {
    const dialog = dialogRef.current
    if (dialog?.matches(':modal')) dialog.close()
    setIsModalOpen(false)
  }, [])

  const handleBackdropClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) close()
  }

  useEffect(() => {
    const dialog = dialogRef.current
    if (!isCatalogReady || !dialog) return

    const desktop = window.matchMedia(desktopQuery)
    const syncWidth = () => {
      if (desktop.matches) {
        if (dialog.matches(':modal')) close()
        if (!dialog.open) dialog.show()
      } else if (dialog.open && !dialog.matches(':modal')) {
        dialog.close()
      }
    }

    syncWidth()
    desktop.addEventListener('change', syncWidth)
    return () => desktop.removeEventListener('change', syncWidth)
  }, [isCatalogReady, close])

  useEffect(() => {
    if (!isCatalogReady || !isModalOpen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [isCatalogReady, isModalOpen])

  return { open, close, dialogRef, handleBackdropClick }
}

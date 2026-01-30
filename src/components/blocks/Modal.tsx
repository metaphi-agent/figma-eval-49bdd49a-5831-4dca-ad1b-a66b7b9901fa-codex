import * as React from 'react'
import { cn } from '../../lib/cn'

export function Modal({
  open,
  onClose,
  children,
  className,
}: {
  open: boolean
  onClose: () => void
  children: React.ReactNode
  className?: string
}) {
  React.useEffect(() => {
    if (!open) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50">
      <button
        type="button"
        className="absolute inset-0 bg-[color:var(--color-text)]/20"
        aria-label="Close modal"
        onClick={onClose}
      />
      <div className="absolute inset-0 grid place-items-center px-6">
        <div className={cn('surface w-full max-w-[520px] bg-white p-10', className)}>{children}</div>
      </div>
    </div>
  )
}


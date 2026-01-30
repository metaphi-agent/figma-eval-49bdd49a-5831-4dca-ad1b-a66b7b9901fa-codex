import * as React from 'react'
import { cn } from '../../lib/cn'

export function Drawer({
  open,
  onClose,
  title,
  children,
  widthClassName = 'w-[448px]',
}: {
  open: boolean
  onClose: () => void
  title?: string
  children: React.ReactNode
  widthClassName?: string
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
        aria-label="Close"
        onClick={onClose}
      />
      <div className={cn('absolute right-0 top-0 h-full bg-white shadow-[0_18px_60px_rgba(3,2,41,0.22)]', widthClassName)}>
        <div className="flex items-start justify-between p-8">
          {title ? <div className="text-lg font-extrabold text-[color:var(--color-text)]/85">{title}</div> : <span />}
          <button
            className="grid h-11 w-11 place-items-center rounded-full bg-[#FCE8EA] text-[#FF4D4F] hover:opacity-90 transition-opacity"
            onClick={onClose}
            aria-label="Close drawer"
          >
            ×
          </button>
        </div>
        <div className="px-8 pb-8">{children}</div>
      </div>
    </div>
  )
}


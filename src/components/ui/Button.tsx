import * as React from 'react'
import { cn } from '../../lib/cn'

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'outline' | 'danger'
type ButtonSize = 'md' | 'lg'

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant
  size?: ButtonSize
  isLoading?: boolean
}

export function Button({
  className,
  variant = 'primary',
  size = 'md',
  isLoading,
  disabled,
  children,
  ...props
}: Props) {
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-xl text-sm font-semibold',
        'transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--color-primary)]/30',
        'disabled:opacity-60 disabled:pointer-events-none',
        size === 'lg' ? 'h-12 px-5' : 'h-11 px-4',
        variant === 'primary' &&
          'bg-[color:var(--color-primary)] text-white hover:bg-[color:var(--color-primary-600)] active:bg-[color:var(--color-primary-600)]',
        variant === 'secondary' &&
          'bg-[#F3F4FF] text-[color:var(--color-primary)] hover:bg-[#EDEEFD] active:bg-[#EDEEFD]',
        variant === 'outline' &&
          'border border-[color:var(--color-border)] bg-white text-[color:var(--color-text)] hover:bg-[#F7F8FF]',
        variant === 'ghost' && 'bg-transparent text-[color:var(--color-muted)] hover:bg-[#F7F8FF]',
        variant === 'danger' &&
          'bg-[color:var(--color-red)] text-white hover:bg-[#ff3b3d] active:bg-[#ff3b3d]',
        className
      )}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <span className="inline-flex items-center gap-2">
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
          <span>Loading</span>
        </span>
      ) : (
        children
      )}
    </button>
  )
}


import { cn } from '../../lib/cn'
import type React from 'react'

type Variant = 'blue' | 'green' | 'orange' | 'red' | 'violet' | 'yellow' | 'gray'

export function Badge({
  children,
  variant = 'gray',
  className,
}: {
  children: React.ReactNode
  variant?: Variant
  className?: string
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center justify-center rounded-full px-4 py-2 text-xs font-bold',
        variant === 'green' && 'bg-[#E8F6EE] text-[#2E9958]',
        variant === 'orange' && 'bg-[#FCEFE6] text-[#FF8A65]',
        variant === 'yellow' && 'bg-[#FFF6DC] text-[#F7C948]',
        variant === 'red' && 'bg-[#FCE8EA] text-[#FF4D4F]',
        variant === 'blue' && 'bg-[#EAF2FF] text-[#4B6FFF]',
        variant === 'violet' && 'bg-[#EEF0FF] text-[color:var(--color-primary)]',
        variant === 'gray' && 'bg-[#F3F4F8] text-[color:var(--color-muted)]',
        className
      )}
    >
      {children}
    </span>
  )
}

import * as React from 'react'
import { cn } from '../../lib/cn'

type Props = Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> & {
  label?: string
  error?: string
  right?: React.ReactNode
}

export function TextInput({ label, error, right, className, ...props }: Props) {
  const id = React.useId()

  return (
    <label className="block">
      {label ? <div className="mb-2 text-xs font-bold text-[color:var(--color-text)]/80">{label}</div> : null}
      <div
        className={cn(
          'relative flex items-center rounded-xl bg-[#F4F5F7] px-4',
          'transition-shadow duration-150',
          error ? 'ring-2 ring-[color:var(--color-red)]/25' : 'focus-within:ring-2 focus-within:ring-[color:var(--color-primary)]/25'
        )}
      >
        <input
          id={id}
          className={cn(
            'h-11 w-full bg-transparent text-sm text-[color:var(--color-text)] placeholder:text-[color:var(--color-muted)]',
            'outline-none',
            className
          )}
          {...props}
        />
        {right ? <div className="ml-3 flex items-center text-[color:var(--color-muted)]">{right}</div> : null}
      </div>
      {error ? <div className="mt-2 text-xs font-semibold text-[color:var(--color-red)]">{error}</div> : null}
    </label>
  )
}


import * as React from 'react'
import { cn } from '../../lib/cn'
import { Icon } from './Icon'

type Props = Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> & {
  label?: string
}

export function Checkbox({ checked, defaultChecked, onChange, label, className, ...props }: Props) {
  const id = React.useId()
  const isChecked = Boolean(checked ?? defaultChecked)

  return (
    <label htmlFor={id} className={cn('inline-flex items-center gap-3 text-sm text-[color:var(--color-muted)]', className)}>
      <span className="relative grid h-5 w-5 place-items-center rounded-md border border-[color:var(--color-border)] bg-white">
        <input id={id} type="checkbox" className="absolute inset-0 opacity-0" checked={checked} defaultChecked={defaultChecked} onChange={onChange} {...props} />
        {isChecked ? (
          <span className="grid h-5 w-5 place-items-center rounded-md bg-[color:var(--color-primary)]">
            <Icon name="check" className="h-3.5 w-3.5 invert" alt="" />
          </span>
        ) : null}
      </span>
      {label ? <span>{label}</span> : null}
    </label>
  )
}


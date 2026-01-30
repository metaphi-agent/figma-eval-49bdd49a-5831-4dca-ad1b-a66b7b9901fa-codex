import { Icon } from '../ui/Icon'
import { cn } from '../../lib/cn'
import type React from 'react'

export function PageHeader({
  title,
  right,
}: {
  title: string
  right?: React.ReactNode
}) {
  return (
    <div className="mb-6 flex items-center justify-between">
      <h1 className="text-2xl font-extrabold tracking-tight">{title}</h1>
      <div className={cn('flex items-center gap-4')}>{right}</div>
    </div>
  )
}

export function DateChip({ value }: { value: string }) {
  return (
    <button className="inline-flex h-10 items-center gap-2 rounded-xl bg-white px-4 text-xs font-bold text-[color:var(--color-muted)] shadow-[0_10px_30px_rgba(3,2,41,0.05)] hover:bg-[#F7F8FF] transition-colors duration-150">
      <span>{value}</span>
      <Icon name="chevron-down" className="h-4 w-4" alt="" />
    </button>
  )
}

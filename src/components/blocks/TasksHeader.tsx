import { cn } from '../../lib/cn'
import { Button } from '../ui/Button'
import { Icon } from '../ui/Icon'
import { TextInput } from '../ui/TextInput'
import type React from 'react'

type Tab = 'list' | 'board' | 'timeline'

export function TasksHeader({
  active,
  right,
  showSearch = true,
}: {
  active: Tab
  right?: React.ReactNode
  showSearch?: boolean
}) {
  const tabs: Array<{ key: Tab; label: string; href: string }> = [
    { key: 'list', label: 'List', href: '#/tasks/list' },
    { key: 'board', label: 'Board', href: '#/tasks/board' },
    { key: 'timeline', label: 'Timeline', href: '#/tasks/timeline' },
  ]

  return (
    <div className="mb-6">
      <div className="flex items-center justify-between">
        <div className="text-2xl font-extrabold tracking-tight">Task Preview</div>
        <div className="flex items-center gap-4">
          {showSearch ? (
            <div className="w-[260px]">
              <TextInput placeholder="Search" right={<Icon name="search" alt="" />} />
            </div>
          ) : null}
          {right ?? (
            <Button>
              <Icon name="plus" className="h-4 w-4 invert" alt="" />
              Add Task
            </Button>
          )}
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between">
        <div className="flex rounded-xl bg-[#F2F3FA] p-1">
          {tabs.map((t) => (
            <a
              key={t.key}
              href={t.href}
              className={cn(
                'grid h-10 place-items-center rounded-xl px-6 text-xs font-extrabold transition-colors duration-150',
                active === t.key ? 'bg-[color:var(--color-primary)] text-white' : 'text-[color:var(--color-muted)] hover:bg-white'
              )}
            >
              {t.label}
            </a>
          ))}
        </div>
        <div>{active === 'board' ? right : null}</div>
      </div>
    </div>
  )
}

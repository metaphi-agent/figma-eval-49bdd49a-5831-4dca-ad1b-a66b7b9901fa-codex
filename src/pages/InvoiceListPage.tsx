import * as React from 'react'
import { useSearchParams } from 'react-router-dom'
import { PageHeader } from '../components/blocks/PageHeader'
import { Button } from '../components/ui/Button'
import { Icon } from '../components/ui/Icon'
import { TextInput } from '../components/ui/TextInput'
import { Badge } from '../components/ui/Badge'
import { Checkbox } from '../components/ui/Checkbox'
import { cn } from '../lib/cn'

type Status = 'Complete' | 'Pending' | 'Cancel'

type Row = {
  id: string
  name: string
  email: string
  date: string
  status: Status
  starred?: boolean
  avatarBg: string
}

const initialRows: Row[] = [
  { id: '#876364', name: 'Arrora gaur', email: 'arroragaur@gmail.com', date: '12 Dec, 2020', status: 'Complete', starred: true, avatarBg: '#FBE7E7' },
  { id: '#876123', name: 'James Mullican', email: 'jamesmullican@gmail.com', date: '10 Dec, 2020', status: 'Pending', starred: true, avatarBg: '#E7F6FF' },
  { id: '#876213', name: 'Robert Bacins', email: 'robertbacins@gmail.com', date: '09 Dec, 2020', status: 'Complete', avatarBg: '#EAF2FF' },
  { id: '#876987', name: 'Bethany Jackson', email: 'bethanyjackson@gmail.com', date: '09 Dec, 2020', status: 'Cancel', starred: true, avatarBg: '#F7E7FF' },
  { id: '#871345', name: 'Anne Jacob', email: 'annejacob@gmail.com', date: '10 Dec, 2020', status: 'Complete', avatarBg: '#FDE7D9' },
  { id: '#872345', name: 'Bethany jackson', email: 'bethanyjackson@gmail.com', date: '10 Dec, 2020', status: 'Pending', starred: true, avatarBg: '#E7F7EC' },
  { id: '#872346', name: 'James Mullican', email: 'jamesmullican@gmail.com', date: '10 Dec, 2020', status: 'Complete', avatarBg: '#EAF2FF' },
  { id: '#873245', name: 'Jhon Deo', email: 'jhondeo32@gmail.com', date: '08 Dec, 2020', status: 'Complete', starred: true, avatarBg: '#E7F6FF' },
  { id: '#876364', name: 'Bethany jackson', email: 'bethanyjackson@gmail.com', date: '02 Dec, 2020', status: 'Cancel', starred: true, avatarBg: '#FBE7E7' },
  { id: '#878769', name: 'James Mullican', email: 'jamesmullican@gmail.com', date: '01 Dec, 2020', status: 'Pending', starred: true, avatarBg: '#F7E7FF' },
]

function statusBadge(status: Status) {
  if (status === 'Complete') return <Badge variant="green">Complete</Badge>
  if (status === 'Pending') return <Badge variant="orange">Pending</Badge>
  return <Badge variant="red">Cancel</Badge>
}

export default function InvoiceListPage() {
  const [searchParams] = useSearchParams()
  const [query, setQuery] = React.useState('')
  const [selected, setSelected] = React.useState<Record<string, boolean>>({})
  const [rows, setRows] = React.useState<Row[]>(initialRows)
  const [dropdownRowId, setDropdownRowId] = React.useState<string | null>(null)

  React.useEffect(() => {
    const show = searchParams.get('dropdown')
    if (show === '1') setDropdownRowId(initialRows[1]?.id ?? null)
  }, [searchParams])

  const filtered = rows.filter((r) => {
    if (!query.trim()) return true
    const q = query.toLowerCase()
    return [r.id, r.name, r.email, r.date, r.status].some((v) => v.toLowerCase().includes(q))
  })

  return (
    <div>
      <PageHeader
        title="Invoice List"
        right={
          <>
            <div className="w-[260px]">
              <TextInput
                aria-label="Search"
                placeholder="Search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                right={<Icon name="search" className="h-4 w-4" alt="" />}
              />
            </div>
            <Button onClick={() => (window.location.hash = '#/invoice/new')}>
              <Icon name="plus" className="h-4 w-4 invert" alt="" />
              Add New
            </Button>
          </>
        }
      />

      <section className="surface overflow-hidden">
        <div className="grid grid-cols-[48px_140px_1fr_1.2fr_180px_180px_44px_44px] items-center gap-4 bg-[#FBFBFE] px-7 py-4 text-[11px] font-extrabold text-[color:var(--color-muted)]">
          <Checkbox
            checked={
              filtered.length > 0 &&
              filtered.every((r) => selected[r.id] === true)
            }
            onChange={(e) => {
              const next: Record<string, boolean> = {}
              for (const r of filtered) next[r.id] = e.target.checked
              setSelected(next)
            }}
          />
          <div className="flex items-center gap-2">
            Invoice Id <Icon name="chevron-down" className="opacity-60" alt="" />
          </div>
          <div className="flex items-center gap-2">
            Name <Icon name="chevron-down" className="opacity-60" alt="" />
          </div>
          <div className="flex items-center gap-2">
            Email <Icon name="chevron-down" className="opacity-60" alt="" />
          </div>
          <div className="flex items-center gap-2">
            Date <Icon name="chevron-down" className="opacity-60" alt="" />
          </div>
          <div className="flex items-center gap-2">
            Status <Icon name="chevron-down" className="opacity-60" alt="" />
          </div>
          <div />
          <button className="grid h-9 w-9 place-items-center rounded-xl hover:bg-[#F7F8FF] transition-colors duration-150">
            <Icon name="trash" className="h-4 w-4 opacity-70" alt="" />
          </button>
        </div>

        <div className="divide-y divide-[color:var(--color-border)]">
          {filtered.map((r) => (
            <div
              key={`${r.id}-${r.email}`}
              className="grid grid-cols-[48px_140px_1fr_1.2fr_180px_180px_44px_44px] items-center gap-4 px-7 py-4"
            >
              <Checkbox
                checked={selected[r.id] === true}
                onChange={(e) => setSelected((s) => ({ ...s, [r.id]: e.target.checked }))}
              />
              <div className="text-sm font-semibold text-[color:var(--color-text)]/80">{r.id}</div>
              <div className="flex items-center gap-4">
                <div className="h-10 w-10 rounded-full" style={{ backgroundColor: r.avatarBg }} />
                <div className="text-sm font-semibold text-[color:var(--color-text)]/80">{r.name}</div>
              </div>
              <div className="flex items-center gap-3 text-sm font-semibold text-[color:var(--color-text)]/70">
                <span className="grid h-7 w-7 place-items-center rounded-full bg-[#EAF7EF] text-[#2E9958]">
                  <Icon name="mail" className="h-4 w-4" alt="" />
                </span>
                <span>{r.email}</span>
              </div>
              <div className="flex items-center gap-3 text-sm font-semibold text-[color:var(--color-text)]/70">
                <span className="grid h-7 w-7 place-items-center rounded-full bg-[#EEF0FF] text-[color:var(--color-primary)]">
                  <Icon name="calendar" className="h-4 w-4" alt="" />
                </span>
                <span>{r.date}</span>
              </div>
              <div>{statusBadge(r.status)}</div>
              <button
                className={cn(
                  'grid h-9 w-9 place-items-center rounded-xl transition-colors duration-150',
                  r.starred ? 'text-[#F7C948]' : 'text-[color:var(--color-muted)]',
                  'hover:bg-[#F7F8FF]'
                )}
                onClick={() =>
                  setRows((prev) =>
                    prev.map((x) => (x === r ? { ...x, starred: !x.starred } : x))
                  )
                }
                aria-label={r.starred ? 'Unstar' : 'Star'}
              >
                <Icon name="star" className="h-4 w-4" alt="" />
              </button>
              <div className="relative">
                <button
                  className="grid h-9 w-9 place-items-center rounded-xl text-[color:var(--color-muted)] hover:bg-[#F7F8FF] transition-colors duration-150"
                  aria-label="Row actions"
                  onClick={() => setDropdownRowId((v) => (v === r.id ? null : r.id))}
                >
                  <Icon name="dots" className="h-4 w-4" alt="" />
                </button>
                {dropdownRowId === r.id ? (
                  <div className="absolute right-0 top-11 w-[160px] rounded-xl bg-white p-2 shadow-[0_18px_40px_rgba(3,2,41,0.15)]">
                    <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-semibold text-[color:var(--color-primary)] hover:bg-[#F7F8FF]">
                      <Icon name="edit" className="h-4 w-4" alt="" /> Edit
                    </button>
                    <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-semibold text-[color:var(--color-red)] hover:bg-[#FCE8EA]">
                      <Icon name="trash" className="h-4 w-4" alt="" /> Delete
                    </button>
                  </div>
                ) : null}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

import * as React from 'react'
import { useSearchParams } from 'react-router-dom'
import { PageHeader } from '../components/blocks/PageHeader'
import { Button } from '../components/ui/Button'
import { Icon } from '../components/ui/Icon'
import { TextInput } from '../components/ui/TextInput'
import { Badge } from '../components/ui/Badge'
import { Modal } from '../components/blocks/Modal'
import { cn } from '../lib/cn'

type View = 'Day' | 'Week' | 'Month' | 'Year'

function Segmented({
  value,
  onChange,
}: {
  value: View
  onChange: (v: View) => void
}) {
  const options: View[] = ['Day', 'Week', 'Month', 'Year']
  return (
    <div className="flex rounded-xl bg-[#F2F3FA] p-1">
      {options.map((opt) => {
        const active = opt === value
        return (
          <button
            key={opt}
            className={cn(
              'h-10 rounded-xl px-5 text-xs font-extrabold transition-colors duration-150',
              active ? 'bg-[color:var(--color-primary)] text-white' : 'text-[color:var(--color-muted)] hover:bg-white'
            )}
            onClick={() => onChange(opt)}
          >
            {opt}
          </button>
        )
      })}
    </div>
  )
}

export default function CalendarPage() {
  const [searchParams] = useSearchParams()
  const [view, setView] = React.useState<View>('Month')
  const [openCreate, setOpenCreate] = React.useState(false)

  React.useEffect(() => {
    if (searchParams.get('create') === '1') setOpenCreate(true)
  }, [searchParams])

  return (
    <div>
      <PageHeader
        title="Calendar"
        right={
          <Segmented
            value={view}
            onChange={(v) => {
              setView(v)
              if (v === 'Day') window.location.hash = '#/calendar/day'
              if (v === 'Year') window.location.hash = '#/calendar/year'
            }}
          />
        }
      />

      <div className="grid grid-cols-[340px_1fr] gap-6">
        <aside className="surface p-6">
          <Button className="w-full justify-center" size="lg" onClick={() => setOpenCreate(true)}>
            <Icon name="plus" className="h-4 w-4 invert" alt="" />
            Create Schedule
          </Button>
          <div className="mt-6 rounded-2xl bg-[#FBFBFE] p-5">
            <div className="flex items-center justify-between text-xs font-extrabold text-[color:var(--color-text)]/70">
              <span>December 2, 2021</span>
              <div className="flex items-center gap-2 text-[color:var(--color-muted)]">
                <button className="grid h-8 w-8 place-items-center rounded-lg hover:bg-[#F7F8FF]">‹</button>
                <button className="grid h-8 w-8 place-items-center rounded-lg hover:bg-[#F7F8FF]">›</button>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-7 gap-2 text-center text-[11px] font-bold text-[color:var(--color-muted)]">
              {['S', 'S', 'M', 'T', 'W', 'T', 'F'].map((d) => (
                <div key={d}>{d}</div>
              ))}
              {Array.from({ length: 35 }).map((_, i) => {
                const day = i - 1
                const isActive = day === 2
                return (
                  <div
                    key={i}
                    className={cn(
                      'mx-auto grid h-7 w-7 place-items-center rounded-full',
                      isActive ? 'bg-[color:var(--color-primary)] text-white' : 'text-[color:var(--color-muted)]'
                    )}
                  >
                    {day > 0 && day < 32 ? day : ''}
                  </div>
                )
              })}
            </div>
          </div>

          <div className="mt-8">
            <div className="text-sm font-extrabold text-[color:var(--color-text)]/80">People</div>
            <div className="mt-4 rounded-2xl bg-[#FBFBFE] p-5">
              <TextInput placeholder="Search for People" right={<Icon name="search" alt="" />} />
              <div className="mt-5 space-y-4">
                {[
                  { name: 'Eddie Lobanovskiy', email: 'lobanovskiy@gmail.com', bg: '#DDEBFF' },
                  { name: 'Alexey Stave', email: 'alexeyst@gmail.com', bg: '#F3D9FF' },
                  { name: 'Anton Tkacheve', email: 'tkacheveanton@gmail.com', bg: '#D8F0FF' },
                ].map((p) => (
                  <div key={p.email} className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full" style={{ backgroundColor: p.bg }} />
                    <div className="min-w-0">
                      <div className="truncate text-xs font-extrabold text-[color:var(--color-text)]/80">{p.name}</div>
                      <div className="truncate text-[10px] font-semibold text-[color:var(--color-muted)]">{p.email}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <Button variant="outline" className="mt-6 w-full justify-center">
              My Schedule
            </Button>
          </div>
        </aside>

        <section className="surface p-6">
          <div className="flex items-center justify-between">
            <div className="text-xs font-extrabold text-[color:var(--color-text)]/75">December 2, 2021</div>
            <div className="flex items-center gap-2 text-[color:var(--color-muted)]">
              <button className="grid h-9 w-9 place-items-center rounded-xl hover:bg-[#F7F8FF]">‹</button>
              <button className="grid h-9 w-9 place-items-center rounded-xl hover:bg-[#F7F8FF]">›</button>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-7 gap-0 rounded-2xl border border-[color:var(--color-border)] bg-white">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
              <div key={d} className="py-4 text-center text-xs font-extrabold text-[color:var(--color-text)]/80">
                {d}
              </div>
            ))}
            {Array.from({ length: 35 }).map((_, i) => {
              const day = (i % 35) + 1
              const isFocus = day === 2
              const hasEvent = day === 2 || day === 16 || day === 21 || day === 25
              return (
                <div key={i} className="min-h-[92px] border-t border-[color:var(--color-border)] p-3">
                  <div className={cn('text-lg font-extrabold', isFocus ? 'text-[#FF8A65]' : 'text-[color:var(--color-muted)]')}>
                    {day <= 31 ? String(day).padStart(2, '0') : ''}
                  </div>
                  {hasEvent && day <= 31 ? (
                    <div className="mt-2 space-y-2">
                      {day === 2 ? (
                        <>
                          <Badge variant="blue" className="w-full justify-center px-3 py-1.5 text-[10px] font-extrabold">
                            Free day
                          </Badge>
                          <Badge variant="violet" className="w-full justify-center px-3 py-1.5 text-[10px] font-extrabold">
                            Party Time
                          </Badge>
                          <Button variant="outline" className="h-7 w-full px-3 text-[10px] font-extrabold text-[color:var(--color-primary)]">
                            More
                          </Button>
                        </>
                      ) : null}
                      {day === 16 ? (
                        <Badge variant="orange" className="w-full justify-center px-3 py-1.5 text-[10px] font-extrabold text-white" />
                      ) : null}
                      {day === 21 ? (
                        <Badge variant="violet" className="w-full justify-center px-3 py-1.5 text-[10px] font-extrabold">
                          Invited by friends
                        </Badge>
                      ) : null}
                      {day === 25 ? (
                        <Badge variant="blue" className="w-full justify-center px-3 py-1.5 text-[10px] font-extrabold">
                          Christmas Day
                        </Badge>
                      ) : null}
                    </div>
                  ) : null}
                </div>
              )
            })}
          </div>
        </section>
      </div>

      <Modal open={openCreate} onClose={() => setOpenCreate(false)} className="max-w-[640px] p-10">
        <div className="flex items-start justify-between">
          <div className="text-lg font-extrabold text-[color:var(--color-text)]/85">Create an Event</div>
          <button
            className="grid h-11 w-11 place-items-center rounded-full bg-[#FCE8EA] text-[#FF4D4F] hover:opacity-90 transition-opacity"
            onClick={() => setOpenCreate(false)}
            aria-label="Close"
          >
            ×
          </button>
        </div>

        <div className="mt-6 flex rounded-xl bg-[#F2F3FA] p-1">
          {['Event', 'Reminder', 'Task'].map((t, i) => (
            <button
              key={t}
              className={cn(
                'h-10 flex-1 rounded-xl text-xs font-extrabold transition-colors duration-150',
                i === 0 ? 'bg-[#FF8A65] text-white' : 'text-[color:var(--color-muted)] hover:bg-white'
              )}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="mt-6">
          <TextInput placeholder="Add title" />
        </div>

        <div className="mt-6 flex items-center gap-4 rounded-2xl bg-[#FBFBFE] p-5">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-[#FCEFE6] text-[#FF8A65]">
            <Icon name="clock" className="h-4 w-4" alt="" />
          </span>
          <div className="flex-1 text-xs font-extrabold text-[color:var(--color-text)]/75">
            Thursday. December 5 <span className="ml-4 text-[color:var(--color-muted)]">12:00pm</span>
            <span className="mx-2 text-[color:var(--color-muted)]">-</span>
            <span className="text-[color:var(--color-muted)]">1:00pm</span>
            <div className="mt-1 text-[10px] font-semibold text-[color:var(--color-muted)]">
              Time zone - Does not repeat
            </div>
          </div>
          <button className="text-xs font-extrabold text-[#FF8A65] hover:underline">Find a time</button>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-4">
          <Button size="lg">
            <Icon name="user" className="h-4 w-4 invert" alt="" />
            Add People
          </Button>
          <Button size="lg" variant="outline" className="text-[color:var(--color-primary)]">
            <Icon name="pin" className="h-4 w-4" alt="" />
            Add Location
          </Button>
        </div>

        <div className="mt-6 flex items-center gap-4 rounded-2xl bg-[#FBFBFE] p-5">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-[#FCEFE6] text-[#FF8A65]">
            <Icon name="calendar" className="h-4 w-4" alt="" />
          </span>
          <div className="flex-1">
            <div className="text-xs font-extrabold text-[color:var(--color-text)]/80">Jhon Deo</div>
            <div className="text-[10px] font-semibold text-[color:var(--color-muted)]">
              Busy - Default visibility - notify 30 minutes before
            </div>
          </div>
        </div>

        <div className="mt-8 flex items-center justify-end gap-4">
          <Button variant="outline" className="w-32 justify-center text-[color:var(--color-primary)]" onClick={() => setOpenCreate(false)}>
            Close
          </Button>
          <Button className="w-32 justify-center" onClick={() => setOpenCreate(false)}>
            Save
          </Button>
        </div>
      </Modal>
    </div>
  )
}

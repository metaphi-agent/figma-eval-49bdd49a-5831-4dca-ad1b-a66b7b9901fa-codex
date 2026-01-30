import { PageHeader } from '../components/blocks/PageHeader'
import { Button } from '../components/ui/Button'
import { Icon } from '../components/ui/Icon'
import { TextInput } from '../components/ui/TextInput'
import { cn } from '../lib/cn'

function MonthCard({ title, active }: { title: string; active?: boolean }) {
  return (
    <div className="rounded-2xl bg-white p-5 shadow-[0_10px_25px_rgba(3,2,41,0.06)]">
      <div className="text-xs font-extrabold text-[color:var(--color-text)]/70">{title}</div>
      <div className="mt-4 grid grid-cols-7 gap-y-2 text-center text-[10px] font-bold text-[color:var(--color-muted)]">
        {['S', 'S', 'M', 'T', 'W', 'T', 'F'].map((d) => (
          <div key={d}>{d}</div>
        ))}
        {Array.from({ length: 35 }).map((_, i) => {
          const day = i - 1
          const isActive = active && day === 2
          return (
            <div
              key={i}
              className={cn(
                'mx-auto grid h-5 w-5 place-items-center rounded-full',
                isActive ? 'bg-[color:var(--color-primary)] text-white' : ''
              )}
            >
              {day > 0 && day < 32 ? day : ''}
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default function CalendarYearPage() {
  const months = [
    'January 2021',
    'February 2021',
    'March 2021',
    'April 2021',
    'May 2021',
    'June 2021',
    'July 2021',
    'August 2021',
    'September 2021',
    'October 2021',
    'November 2021',
    'December 2021',
  ]

  return (
    <div>
      <PageHeader
        title="Calendar"
        right={
          <div className="flex rounded-xl bg-[#F2F3FA] p-1">
            {(['Day', 'Week', 'Month', 'Year'] as const).map((t) => {
              const active = t === 'Year'
              return (
                <a
                  key={t}
                  href={t === 'Month' ? '#/calendar' : t === 'Day' ? '#/calendar/day' : '#/calendar/year'}
                  className={cn(
                    'grid h-10 place-items-center rounded-xl px-6 text-xs font-extrabold transition-colors duration-150',
                    active ? 'bg-[color:var(--color-primary)] text-white' : 'text-[color:var(--color-muted)] hover:bg-white'
                  )}
                >
                  {t}
                </a>
              )
            })}
          </div>
        }
      />

      <div className="grid grid-cols-[340px_1fr] gap-6">
        <aside className="surface p-6">
          <Button className="w-full justify-center" size="lg">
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

        <section>
          <div className="grid grid-cols-3 gap-6">
            {months.map((m) => (
              <MonthCard key={m} title={m} active={m === 'December 2021'} />
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}


import { PageHeader } from '../components/blocks/PageHeader'
import { Button } from '../components/ui/Button'
import { Icon } from '../components/ui/Icon'
import { TextInput } from '../components/ui/TextInput'
import { Badge } from '../components/ui/Badge'
import { cn } from '../lib/cn'

export default function CalendarDayPage() {
  return (
    <div>
      <PageHeader
        title="Calendar"
        right={
          <div className="flex rounded-xl bg-[#F2F3FA] p-1">
            {(['Day', 'Week', 'Month', 'Year'] as const).map((t) => {
              const active = t === 'Day'
              return (
                <a
                  key={t}
                  href={t === 'Month' ? '#/calendar' : t === 'Year' ? '#/calendar/year' : '#/calendar/day'}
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

        <section className="surface overflow-hidden">
          <div className="flex items-center justify-between border-b border-[color:var(--color-border)] px-7 py-5">
            <div className="text-xs font-extrabold text-[color:var(--color-text)]/75">December 2, 2021</div>
            <div className="flex items-center gap-2 text-[color:var(--color-muted)]">
              <button className="grid h-9 w-9 place-items-center rounded-xl hover:bg-[#F7F8FF]">‹</button>
              <button className="grid h-9 w-9 place-items-center rounded-xl hover:bg-[#F7F8FF]">›</button>
            </div>
          </div>

          <div className="relative">
            {['09.00 AM', '10.00 AM', '11.00 AM', '12.00 PM', '01.00 PM', '02.00 PM', '03.00 PM', '04.00 PM', '05.00 PM', '06.00 PM', '07.00 PM', '08.00 PM', '09.00 PM', '10.00 PM', '11.00 PM', '12.00 AM', '01.00 AM'].map((t) => (
              <div key={t} className="grid grid-cols-[120px_1fr] items-center border-b border-[color:var(--color-border)] px-7 py-5">
                <div className="text-[10px] font-extrabold text-[color:var(--color-muted)]">{t}</div>
                <div className="h-0.5" />
              </div>
            ))}

            <div className="pointer-events-none absolute left-[220px] top-[30px]">
              <Badge variant="gray" className="w-44 justify-center bg-[#FF8A65] px-6 py-3 text-xs font-extrabold text-white">
                Invited by friends
              </Badge>
            </div>
            <div className="pointer-events-none absolute left-[520px] top-[200px]">
              <Badge variant="gray" className="w-40 justify-center bg-[#2CC3E8] px-6 py-3 text-xs font-extrabold text-white">
                Prayer Time
              </Badge>
            </div>
            <div className="pointer-events-none absolute left-[760px] top-[310px]">
              <Badge variant="gray" className="w-44 justify-center bg-[#FF8A65] px-6 py-3 text-xs font-extrabold text-white">
                lunch Time
              </Badge>
            </div>
            <div className="pointer-events-none absolute left-[520px] top-[520px]">
              <Badge variant="gray" className="w-44 justify-center bg-[#2E9958] px-6 py-3 text-xs font-extrabold text-white">
                Prayer Time
              </Badge>
            </div>
            <div className="pointer-events-none absolute left-[650px] top-[690px]">
              <Badge variant="gray" className="w-44 justify-center bg-[color:var(--color-primary)] px-6 py-3 text-xs font-extrabold text-white">
                Dinner Time
              </Badge>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

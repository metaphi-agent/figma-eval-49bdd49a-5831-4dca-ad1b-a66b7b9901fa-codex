import { PageHeader } from '../components/blocks/PageHeader'
import { Button } from '../components/ui/Button'
import { Icon } from '../components/ui/Icon'
import { Badge } from '../components/ui/Badge'
import { Checkbox } from '../components/ui/Checkbox'
import { TextInput } from '../components/ui/TextInput'

const scheduleRows = [
  { date: '12 Dec, 2021', time: '10.15AM', location: 'Office Meeting', locationVariant: 'violet' as const },
  { date: '10 Dec, 2021', time: '11.20AM', location: 'Home', locationVariant: 'violet' as const },
  { date: '09 Dec, 2021', time: '11.45AM', location: 'Friends Zone', locationVariant: 'violet' as const },
  { date: '08 Dec, 2021', time: '12.15PM', location: 'Office Meeting', locationVariant: 'violet' as const },
  { date: '07 Dec, 2021', time: '01.20PM', location: 'Home', locationVariant: 'violet' as const },
  { date: '05 Dec, 2021', time: '10.15AM', location: 'Meeting Outside', locationVariant: 'violet' as const },
  { date: '04 Dec, 2021', time: '11.15AM', location: 'Office Meeting', locationVariant: 'violet' as const },
  { date: '04 Dec, 2021', time: '01.25PM', location: 'Home', locationVariant: 'violet' as const },
  { date: '02 Dec, 2021', time: '10.15AM', location: 'Friends', locationVariant: 'violet' as const },
  { date: '01 Dec, 2021', time: '04.30PM', location: 'Meeting Outside', locationVariant: 'violet' as const },
]

export default function ScheduleListPage() {
  return (
    <div>
      <PageHeader title="Schedule List" right={<Button><Icon name="plus" className="h-4 w-4 invert" alt="" />Add New</Button>} />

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
                    className={[
                      'h-7 w-7 mx-auto grid place-items-center rounded-full',
                      isActive ? 'bg-[color:var(--color-primary)] text-white' : 'text-[color:var(--color-muted)]',
                    ].join(' ')}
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
          <div className="grid grid-cols-[56px_200px_200px_1fr_120px] items-center gap-4 bg-[#FBFBFE] px-7 py-4 text-[11px] font-extrabold text-[color:var(--color-muted)]">
            <Checkbox />
            <div className="flex items-center gap-2">
              Date <Icon name="chevron-down" className="opacity-60" alt="" />
            </div>
            <div className="flex items-center gap-2">
              Time <Icon name="chevron-down" className="opacity-60" alt="" />
            </div>
            <div className="flex items-center gap-2">
              Location <Icon name="chevron-down" className="opacity-60" alt="" />
            </div>
            <div />
          </div>

          <div className="divide-y divide-[color:var(--color-border)]">
            {scheduleRows.map((r, idx) => (
              <div
                key={idx}
                className="grid grid-cols-[56px_200px_200px_1fr_120px] items-center gap-4 px-7 py-4"
              >
                <Checkbox />
                <div className="flex items-center gap-3 text-sm font-semibold text-[color:var(--color-text)]/75">
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-[#EEF0FF] text-[color:var(--color-primary)]">
                    <Icon name="calendar" className="h-4 w-4" alt="" />
                  </span>
                  {r.date}
                </div>
                <div className="flex items-center gap-3 text-sm font-semibold text-[color:var(--color-text)]/75">
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-[#F4F6FF] text-[color:var(--color-primary)]">
                    <Icon name="clock" className="h-4 w-4" alt="" />
                  </span>
                  {r.time}
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant={r.locationVariant}>
                    <span className="inline-flex items-center gap-2">
                      <Icon name="pin" className="h-4 w-4" alt="" />
                      {r.location}
                    </span>
                  </Badge>
                </div>
                <div className="flex items-center justify-end gap-3">
                  <button className="grid h-11 w-11 place-items-center rounded-full bg-[#FFF8E6] text-[#F7C948] hover:opacity-90 transition-opacity">
                    <Icon name="edit" className="h-4 w-4" alt="" />
                  </button>
                  <button className="grid h-11 w-11 place-items-center rounded-full bg-[#FCE8EA] text-[#FF4D4F] hover:opacity-90 transition-opacity">
                    <Icon name="trash" className="h-4 w-4" alt="" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}


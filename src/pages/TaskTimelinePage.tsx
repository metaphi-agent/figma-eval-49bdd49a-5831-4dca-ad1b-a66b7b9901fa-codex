import { TasksHeader } from '../components/blocks/TasksHeader'
import { Badge } from '../components/ui/Badge'
import { Icon } from '../components/ui/Icon'
import { cn } from '../lib/cn'

type Lane = 'To Do' | 'Doing' | 'Done'

const lanes: Array<{ title: Lane; active?: boolean }> = [
  { title: 'To Do', active: true },
  { title: 'Doing' },
  { title: 'Done' },
]

type Item = {
  time: string
  title: string
  priority: 'Low' | 'High'
  status: 'On Track'
  startCol: number
  span: number
}

const items: Item[] = [
  { time: '09.00 AM', title: 'Graphic Design', priority: 'Low', status: 'On Track', startCol: 2, span: 6 },
  { time: '11.00 AM', title: 'Dashboard Design', priority: 'High', status: 'On Track', startCol: 5, span: 6 },
  { time: '02.00 PM', title: 'Logo Design', priority: 'High', status: 'On Track', startCol: 5, span: 6 },
  { time: '04.00 PM', title: 'Web Design', priority: 'High', status: 'On Track', startCol: 9, span: 6 },
]

function priorityBadge(priority: Item['priority']) {
  return priority === 'Low' ? <Badge variant="red">Low</Badge> : <Badge variant="blue">High</Badge>
}

export default function TaskTimelinePage() {
  const days = ['9', '30', '01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12', '13', '14']

  return (
    <div>
      <TasksHeader
        active="timeline"
        showSearch={false}
        right={
          <div className="flex items-center gap-4">
            <button className="inline-flex h-11 items-center gap-2 rounded-xl border border-[color:var(--color-border)] bg-white px-4 text-xs font-extrabold text-[color:var(--color-muted)] hover:bg-[#F7F8FF]">
              December <span className="opacity-60">2021</span> <Icon name="chevron-down" alt="" />
            </button>
            <button className="inline-flex h-11 items-center gap-3 rounded-xl bg-[color:var(--color-primary)] px-5 text-xs font-extrabold text-white hover:bg-[color:var(--color-primary-600)] transition-colors duration-150">
              <Icon name="plus" className="h-4 w-4 invert" alt="" /> Add Task
            </button>
          </div>
        }
      />

      <div className="grid grid-cols-[220px_1fr] gap-6">
        <aside className="surface p-6">
          <div className="space-y-4">
            {lanes.map((l) => (
              <button
                key={l.title}
                className={cn(
                  'flex w-full items-center justify-between rounded-xl px-5 py-4 text-sm font-extrabold',
                  l.active ? 'bg-[color:var(--color-primary)] text-white' : 'border border-[color:var(--color-border)] bg-white text-[color:var(--color-muted)] hover:bg-[#F7F8FF]'
                )}
              >
                {l.title}
                <span className={cn('text-lg leading-none', l.active ? 'text-white/80' : 'text-[color:var(--color-muted)]')}>›</span>
              </button>
            ))}
          </div>
        </aside>

        <section className="surface overflow-hidden">
          <div className="flex items-center justify-between border-b border-[color:var(--color-border)] px-7 py-5">
            <div className="text-xs font-extrabold text-[color:var(--color-muted)]"> </div>
            <div className="flex items-center gap-2 text-[color:var(--color-muted)]" />
          </div>

          <div className="grid grid-cols-[90px_1fr]">
            <div className="border-r border-[color:var(--color-border)]">
              {['09.00 AM', '10.00 AM', '11.00 AM', '12.00 PM', '01.00 PM', '02.00 PM', '03.00 PM', '04.00 PM', '05.00 PM'].map((t) => (
                <div key={t} className="h-20 border-b border-[color:var(--color-border)] px-5 py-6 text-[10px] font-extrabold text-[color:var(--color-muted)]">
                  {t}
                </div>
              ))}
            </div>

            <div>
              <div className="grid grid-cols-16 gap-0 border-b border-[color:var(--color-border)] px-5 py-4 text-center text-xs font-extrabold text-[color:var(--color-muted)]">
                {days.map((d) => (
                  <div key={d} className={cn('py-2', d === '02' ? 'rounded-xl bg-[color:var(--color-primary)] text-white' : '')}>
                    {d}
                  </div>
                ))}
              </div>

              <div className="relative">
                {Array.from({ length: 9 }).map((_, row) => (
                  <div key={row} className="h-20 border-b border-[color:var(--color-border)]" />
                ))}

                <div className="absolute inset-0 px-5 py-6">
                  <div className="grid grid-cols-16 gap-0">
                    {items.map((it) => (
                      <div
                        key={it.title}
                        className=""
                        style={{ gridColumn: `${it.startCol} / span ${it.span}` }}
                      >
                        <div className="mb-20 mt-0 rounded-2xl bg-white p-4 shadow-[0_12px_30px_rgba(3,2,41,0.08)]">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <span className="grid h-5 w-5 place-items-center rounded-full border border-[color:var(--color-border)] bg-white" />
                              <div className="text-xs font-extrabold text-[color:var(--color-text)]/80">{it.title}</div>
                            </div>
                            <button className="grid h-8 w-8 place-items-center rounded-xl text-[color:var(--color-muted)] hover:bg-[#F7F8FF]">
                              <Icon name="dots" className="h-4 w-4" alt="" />
                            </button>
                          </div>
                          <div className="mt-3 flex items-center gap-3">
                            {priorityBadge(it.priority)}
                            <Badge variant="yellow">On Track</Badge>
                          </div>
                          <div className="mt-4 flex items-center justify-between">
                            <div className="flex items-center">
                              {Array.from({ length: 4 }).map((_, i) => (
                                <div
                                  key={i}
                                  className={cn('h-7 w-7 rounded-full border-2 border-white', i === 0 ? 'bg-[#DDEBFF]' : i === 1 ? 'bg-[#FBE7E7]' : i === 2 ? 'bg-[#E7F7EC]' : 'bg-[#F3D9FF]')}
                                  style={{ marginLeft: i === 0 ? 0 : -10 }}
                                />
                              ))}
                              <div className="ml-2 grid h-7 w-7 place-items-center rounded-full bg-[#2CC3E8] text-xs font-extrabold text-white">
                                +
                              </div>
                            </div>
                            <div className="text-[10px] font-semibold text-[color:var(--color-muted)]">{it.time}</div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

import { TasksHeader } from '../components/blocks/TasksHeader'
import { Badge } from '../components/ui/Badge'
import { Checkbox } from '../components/ui/Checkbox'
import { Icon } from '../components/ui/Icon'

type Row = {
  name: string
  start: string
  end: string
  members: string
  status: 'Pending' | 'Running' | 'Done'
  checked?: boolean
}

const sections: Array<{ title: string; rows: Row[] }> = [
  {
    title: 'To Do',
    rows: [
      { name: 'Ui Design', start: '03/12/2021', end: '5/12/2021', members: '5 Member', status: 'Pending' },
      { name: 'Logo Design', start: '03/12/2021', end: '5/12/2021', members: '5 Member', status: 'Pending' },
    ],
  },
  {
    title: 'Doing',
    rows: [
      { name: 'Graphic Design', start: '03/12/2021', end: '5/12/2021', members: '5 Member', status: 'Running', checked: true },
      { name: 'Web Design', start: '03/12/2021', end: '5/12/2021', members: '5 Member', status: 'Running', checked: true },
    ],
  },
  {
    title: 'Done',
    rows: [{ name: 'Logo Design', start: '01/12/2021', end: '3/12/2021', members: '5 Member', status: 'Done', checked: true }],
  },
]

function statusBadge(status: Row['status']) {
  if (status === 'Pending') return <Badge variant="orange">Pending</Badge>
  if (status === 'Running') return <Badge variant="violet">Running</Badge>
  return <Badge variant="green">Done</Badge>
}

export default function TaskListPage() {
  return (
    <div>
      <TasksHeader active="list" />

      <div className="space-y-6">
        {sections.map((s) => (
          <section key={s.title} className="surface p-6">
            <div className="flex items-center justify-between">
              <div className="text-sm font-extrabold text-[color:var(--color-text)]/80">{s.title}</div>
              <a href="#/tasks/list" className="text-xs font-extrabold text-[color:var(--color-primary)] hover:underline">
                See More
              </a>
            </div>

            <div className="mt-5 overflow-hidden rounded-2xl border border-[color:var(--color-border)]">
              <div className="grid grid-cols-[110px_1.4fr_1fr_1fr_0.9fr_110px_120px] gap-4 bg-[#FBFBFE] px-6 py-4 text-[11px] font-extrabold text-[color:var(--color-muted)]">
                <div>Check Box</div>
                <div className="flex items-center gap-2">
                  Task Name <Icon name="chevron-down" className="opacity-60" alt="" />
                </div>
                <div className="flex items-center gap-2">
                  Start Date <Icon name="chevron-down" className="opacity-60" alt="" />
                </div>
                <div className="flex items-center gap-2">
                  End Date <Icon name="chevron-down" className="opacity-60" alt="" />
                </div>
                <div className="flex items-center gap-2">
                  Member <Icon name="chevron-down" className="opacity-60" alt="" />
                </div>
                <div className="flex items-center gap-2">
                  Status <Icon name="chevron-down" className="opacity-60" alt="" />
                </div>
                <div>Actions</div>
              </div>

              <div className="divide-y divide-[color:var(--color-border)]">
                {s.rows.map((r) => (
                  <div key={r.name} className="grid grid-cols-[110px_1.4fr_1fr_1fr_0.9fr_110px_120px] items-center gap-4 px-6 py-4 text-sm">
                    <Checkbox defaultChecked={r.checked} />
                    <div className="flex items-center gap-3 font-semibold text-[color:var(--color-primary)]">
                      <div className="grid h-8 w-8 place-items-center rounded-full bg-[#F4F6FF]">
                        <span className="h-2 w-2 rounded-full bg-[color:var(--color-primary)]" />
                      </div>
                      {r.name}
                    </div>
                    <div className="font-semibold text-[color:var(--color-text)]/70">{r.start}</div>
                    <div className="font-semibold text-[#FF4D4F]">{r.end}</div>
                    <div className="font-semibold text-[color:var(--color-muted)]">{r.members}</div>
                    <div>{statusBadge(r.status)}</div>
                    <div className="flex items-center gap-3">
                      <button className="grid h-10 w-10 place-items-center rounded-full bg-[#F4F6FF] text-[color:var(--color-primary)] hover:opacity-90 transition-opacity">
                        <Icon name="edit" className="h-4 w-4" alt="" />
                      </button>
                      <button className="grid h-10 w-10 place-items-center rounded-full bg-[#FCE8EA] text-[#FF4D4F] hover:opacity-90 transition-opacity">
                        <Icon name="trash" className="h-4 w-4" alt="" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}


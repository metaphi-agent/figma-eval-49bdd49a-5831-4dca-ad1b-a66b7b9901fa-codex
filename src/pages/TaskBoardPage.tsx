import { TasksHeader } from '../components/blocks/TasksHeader'
import { Badge } from '../components/ui/Badge'
import { Icon } from '../components/ui/Icon'
import { cn } from '../lib/cn'

type Card = {
  title: string
  priority: 'Low' | 'Medium' | 'High'
  status: 'On Track' | 'At risk'
  desc: string
  avatars: number
  comments: string
  likes: string
  preview?: boolean
}

const columns: Array<{ title: string; cards: Card[] }> = [
  {
    title: 'ToDo',
    cards: [
      {
        title: 'Dashboard Design',
        priority: 'Low',
        status: 'On Track',
        desc: 'Discussion for management dashboard ui design',
        avatars: 4,
        comments: '112',
        likes: '1.2k',
      },
      {
        title: 'Landing page Design',
        priority: 'Medium',
        status: 'At risk',
        desc: 'Discussion for management dashboard ui design',
        avatars: 4,
        comments: '112',
        likes: '1.2k',
      },
      {
        title: 'E-Shop Mobile App',
        priority: 'High',
        status: 'On Track',
        desc: 'Discussion for management dashboard ui design',
        avatars: 4,
        comments: '112',
        likes: '1.2k',
      },
    ],
  },
  {
    title: 'In Progress',
    cards: [
      {
        title: 'Dashboard Design',
        priority: 'High',
        status: 'On Track',
        desc: 'Discussion for management dashboard ui design',
        avatars: 4,
        comments: '112',
        likes: '1.2k',
      },
      {
        title: 'E-Shop Mobile App',
        priority: 'Low',
        status: 'On Track',
        desc: 'Discussion for management dashboard ui design',
        avatars: 4,
        comments: '112',
        likes: '1.2k',
        preview: true,
      },
    ],
  },
  {
    title: 'In Review',
    cards: [
      {
        title: 'Dashboard Design',
        priority: 'Medium',
        status: 'On Track',
        desc: 'Discussion for management dashboard ui design',
        avatars: 4,
        comments: '112',
        likes: '1.2k',
        preview: true,
      },
      {
        title: 'E-Shop Mobile App',
        priority: 'Low',
        status: 'On Track',
        desc: 'Discussion for management dashboard ui design',
        avatars: 4,
        comments: '112',
        likes: '1.2k',
        preview: true,
      },
    ],
  },
  {
    title: 'Done',
    cards: [
      {
        title: 'Dashboard Design',
        priority: 'High',
        status: 'On Track',
        desc: 'Discussion for management dashboard ui design',
        avatars: 4,
        comments: '112',
        likes: '1.2k',
        preview: true,
      },
    ],
  },
]

function priorityBadge(priority: Card['priority']) {
  if (priority === 'Low') return <Badge variant="red">Low</Badge>
  if (priority === 'Medium') return <Badge variant="orange">Medium</Badge>
  return <Badge variant="blue">High</Badge>
}

function statusBadge(status: Card['status']) {
  return status === 'At risk' ? <Badge variant="red">At risk</Badge> : <Badge variant="yellow">On Track</Badge>
}

export default function TaskBoardPage() {
  return (
    <div>
      <TasksHeader
        active="board"
        right={
          <button className="inline-flex h-11 items-center gap-3 rounded-xl bg-[color:var(--color-primary)] px-5 text-xs font-extrabold text-white hover:bg-[color:var(--color-primary-600)] transition-colors duration-150">
            Filter <Icon name="grid" className="h-4 w-4 invert" alt="" />
          </button>
        }
      />

      <div className="grid grid-cols-4 gap-6">
        {columns.map((c) => (
          <div key={c.title}>
            <div className="mb-4 text-lg font-extrabold text-[color:var(--color-text)]/70">{c.title}</div>
            <div className="space-y-6">
              {c.cards.map((card) => (
                <div key={card.title} className="surface p-5">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <span className="grid h-5 w-5 place-items-center rounded-full border border-[color:var(--color-border)] bg-white" />
                      <div className="text-xs font-extrabold text-[color:var(--color-text)]/80">{card.title}</div>
                    </div>
                    <button className="grid h-8 w-8 place-items-center rounded-xl text-[color:var(--color-muted)] hover:bg-[#F7F8FF]">
                      <Icon name="dots" className="h-4 w-4" alt="" />
                    </button>
                  </div>

                  <div className="mt-3 flex items-center gap-3">
                    {priorityBadge(card.priority)}
                    {statusBadge(card.status)}
                  </div>

                  <div className="mt-4 text-xs font-semibold text-[color:var(--color-muted)]">{card.desc}</div>

                  {card.preview ? (
                    <div className="mt-5 grid grid-cols-2 gap-3">
                      <div className="h-16 rounded-xl bg-[#F4F6FF]" />
                      <div className="h-16 rounded-xl bg-[#FFEFE6]" />
                    </div>
                  ) : null}

                  <div className="mt-5 flex items-center justify-between">
                    <div className="flex items-center">
                      {Array.from({ length: card.avatars }).map((_, i) => (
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

                    <div className="flex items-center gap-4 text-[10px] font-semibold text-[color:var(--color-muted)]">
                      <div className="flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-[#C9CAD5]" /> {card.comments}
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-[#C9CAD5]" /> {card.likes}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}


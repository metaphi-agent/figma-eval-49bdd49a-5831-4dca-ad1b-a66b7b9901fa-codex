import * as React from 'react'
import { PageHeader } from '../components/blocks/PageHeader'
import { Button } from '../components/ui/Button'
import { Icon } from '../components/ui/Icon'
import { Badge } from '../components/ui/Badge'
import { cn } from '../lib/cn'

type Row = {
  name: string
  email: string
  phone: string
  gender: 'Male' | 'Female'
  avatarBg: string
}

const rows: Row[] = [
  { name: 'Jhon Deo', email: 'jhondeo2211@gmail.com', phone: '+33757005467', gender: 'Male', avatarBg: '#DDEBFF' },
  { name: 'Shelby Goode', email: 'shelbygoode481@gmail.com', phone: '+33757005467', gender: 'Female', avatarBg: '#E7F6FF' },
  { name: 'Robert Bacins', email: 'robertbacins4182@.com', phone: '+33757005467', gender: 'Male', avatarBg: '#FBE7E7' },
  { name: 'Jhon Carilo', email: 'john carilo182@.com', phone: '+33757805467', gender: 'Male', avatarBg: '#EAF2FF' },
  { name: 'Adriene Watson', email: 'adrienewatson82@.com', phone: '+83757305467', gender: 'Female', avatarBg: '#FDE7D9' },
  { name: 'Jhon Deo', email: 'jhondeo24823@.com', phone: '+63475700546', gender: 'Male', avatarBg: '#F7E7FF' },
  { name: 'Mark Ruffalo', email: 'markruffalo3735@.com', phone: '+33757005467', gender: 'Male', avatarBg: '#E7F7EC' },
  { name: 'Bethany Jackson', email: 'bethanyjackson5@.com', phone: '+33757005467', gender: 'Female', avatarBg: '#F3D9FF' },
  { name: 'Christine Huston', email: 'christinehuston4@.com', phone: '+33757005467', gender: 'Male', avatarBg: '#D8F0FF' },
  { name: 'Anne Jacob', email: 'annejacob2@ummoh.com', phone: '+33757005467', gender: 'Male', avatarBg: '#FFE7E6' },
  { name: 'James Mullican', email: 'jamesmullican5346@.com', phone: '+33757005467', gender: 'Male', avatarBg: '#EAF2FF' },
]

export default function CustomerListPage() {
  const [openRow, setOpenRow] = React.useState<number | null>(0)

  return (
    <div>
      <PageHeader
        title="Customer List"
        right={
          <Button onClick={() => (window.location.hash = '#/customers/new')}>
            <Icon name="plus" className="h-4 w-4 invert" alt="" />
            Add Customer
          </Button>
        }
      />

      <div className="grid grid-cols-[1fr_360px] gap-6">
        <section className="surface overflow-hidden">
          <div className="grid grid-cols-[1.2fr_1.4fr_1fr_140px_60px] items-center gap-4 bg-[#FBFBFE] px-7 py-4 text-[11px] font-extrabold text-[color:var(--color-muted)]">
            <div className="flex items-center gap-2">
              Name <Icon name="chevron-down" className="opacity-60" alt="" />
            </div>
            <div className="flex items-center gap-2">
              Email <Icon name="chevron-down" className="opacity-60" alt="" />
            </div>
            <div className="flex items-center gap-2">
              Phone number <Icon name="chevron-down" className="opacity-60" alt="" />
            </div>
            <div className="flex items-center gap-2">
              Gender <Icon name="chevron-down" className="opacity-60" alt="" />
            </div>
            <div />
          </div>

          <div className="divide-y divide-[color:var(--color-border)]">
            {rows.map((r, idx) => (
              <div key={r.email} className="relative grid grid-cols-[1.2fr_1.4fr_1fr_140px_60px] items-center gap-4 px-7 py-4">
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 rounded-full" style={{ backgroundColor: r.avatarBg }} />
                  <div className="text-sm font-semibold text-[color:var(--color-text)]/80">{r.name}</div>
                </div>
                <div className="text-sm font-semibold text-[color:var(--color-text)]/70">{r.email}</div>
                <div className="text-sm font-semibold text-[color:var(--color-text)]/70">{r.phone}</div>
                <div>
                  <Badge variant={r.gender === 'Male' ? 'blue' : 'orange'}>{r.gender}</Badge>
                </div>
                <div className="justify-self-end">
                  <button
                    className="grid h-9 w-9 place-items-center rounded-xl text-[color:var(--color-muted)] hover:bg-[#F7F8FF] transition-colors duration-150"
                    onClick={() => setOpenRow((v) => (v === idx ? null : idx))}
                    aria-label="Row actions"
                  >
                    <Icon name="dots" className="h-4 w-4" alt="" />
                  </button>
                  {openRow === idx ? (
                    <div className="absolute right-6 top-[58px] z-10 w-[160px] rounded-xl bg-white p-2 shadow-[0_18px_40px_rgba(3,2,41,0.15)]">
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

        <aside className="space-y-6">
          <div className="surface p-6 text-center">
            <div className="mx-auto h-20 w-20 rounded-full bg-[#DDEBFF]" />
            <div className="mt-4 text-lg font-extrabold">Jhon Deo</div>
            <div className="text-xs font-semibold text-[color:var(--color-muted)]">UI/UX Designer</div>
          </div>

          <div className="surface p-6">
            <div className="text-sm font-extrabold text-[color:var(--color-text)]/80">Contact Info</div>
            <div className="mt-5 space-y-4 text-sm font-semibold text-[color:var(--color-muted)]">
              <div className="flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-[#F4F6FF] text-[color:var(--color-primary)]">
                  <Icon name="mail" className="h-4 w-4" alt="" />
                </span>
                kajope5182@ummoh.com
              </div>
              <div className="flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-[#F4F6FF] text-[color:var(--color-primary)]">
                  <Icon name="clock" className="h-4 w-4" alt="" />
                </span>
                33757005467
              </div>
              <div className="flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-[#F4F6FF] text-[color:var(--color-primary)]">
                  <Icon name="pin" className="h-4 w-4" alt="" />
                </span>
                <span>2239 Hog Camp Road Schaumburg</span>
              </div>
            </div>
          </div>

          <div className="surface p-6">
            <div className="flex items-center justify-between">
              <div className="text-sm font-extrabold text-[color:var(--color-text)]/80">Performance</div>
              <button className="grid h-9 w-9 place-items-center rounded-xl text-[color:var(--color-muted)] hover:bg-[#F7F8FF] transition-colors duration-150">
                <Icon name="dots" className="h-4 w-4" alt="" />
              </button>
            </div>

            <div className="mt-6 rounded-2xl bg-[#FBFBFE] p-5">
              <div className="flex items-end justify-between">
                {[
                  { m: 'Jan', h: 28 },
                  { m: 'Feb', h: 72, tip: '2.33k' },
                  { m: 'Mar', h: 44 },
                  { m: 'Apr', h: 60 },
                  { m: 'May', h: 50 },
                  { m: 'Jun', h: 78 },
                ].map((b) => (
                  <div key={b.m} className="flex w-9 flex-col items-center gap-2">
                    <div className="relative h-20 w-2 rounded-full bg-[#EDEFFC]">
                      <div className={cn('absolute bottom-0 left-0 right-0 rounded-full', b.m === 'Feb' ? 'bg-[#FF8A65]' : 'bg-[#FFDDCF]')} style={{ height: `${b.h}%` }} />
                      {b.tip ? (
                        <div className="absolute -top-7 left-1/2 -translate-x-1/2 rounded-lg bg-[#FF8A65] px-2 py-1 text-[10px] font-extrabold text-white">
                          {b.tip}
                        </div>
                      ) : null}
                    </div>
                    <div className="text-[10px] font-semibold text-[color:var(--color-muted)]">{b.m}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="rounded-2xl bg-[#FBFBFE] p-5 text-center">
                <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-[#F4F6FF]">
                  <div className="text-xs font-extrabold text-[color:var(--color-text)]/80">70%</div>
                </div>
              </div>
              <div className="rounded-2xl bg-[#FBFBFE] p-5 text-center">
                <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-[#F4F6FF]">
                  <div className="text-xs font-extrabold text-[color:var(--color-text)]/80">60%</div>
                </div>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}


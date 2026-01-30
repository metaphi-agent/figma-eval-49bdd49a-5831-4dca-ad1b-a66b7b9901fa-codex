import * as React from 'react'
import { PageHeader } from '../components/blocks/PageHeader'
import { Icon } from '../components/ui/Icon'
import { TextInput } from '../components/ui/TextInput'
import { cn } from '../lib/cn'

type Thread = {
  name: string
  message: string
  time: string
  bg: string
  selected?: boolean
  online?: boolean
}

const threads: Thread[] = [
  { name: 'Shelby Goode', message: 'Lorem Ipsum is simply dummy text of the printing', time: '1 min ago', bg: '#DDEBFF' },
  { name: 'Robert Bacins', message: 'Lorem Ipsum is simply dummy text of the printing', time: '9 min ago', bg: '#FBE7E7' },
  { name: 'John Carilo', message: 'Lorem Ipsum is simply dummy text of the printing', time: '15 min ago', bg: '#F3D9FF', selected: true, online: true },
  { name: 'Adriene Watson', message: 'Lorem Ipsum is simply dummy text of the printing', time: '21 min ago', bg: '#E7F7EC' },
  { name: 'Jhon Deo', message: 'Lorem Ipsum is simply dummy text of the printing', time: '29 min ago', bg: '#D8F0FF' },
  { name: 'Mark Ruffalo', message: 'Lorem Ipsum is simply dummy text of the printing', time: '45 min ago', bg: '#FFE7E6' },
]

export default function ChatPage() {
  const [tab, setTab] = React.useState<'All' | 'Personal' | 'Teams'>('Personal')
  const [input, setInput] = React.useState('')

  return (
    <div>
      <PageHeader title="" />

      <div className="grid grid-cols-[340px_1fr] gap-6">
        <aside className="surface p-6">
          <div className="flex items-center justify-between">
            <div className="text-sm font-extrabold text-[color:var(--color-text)]/80">Message</div>
            <button className="grid h-10 w-10 place-items-center rounded-full bg-[color:var(--color-primary)] text-white hover:bg-[color:var(--color-primary-600)] transition-colors duration-150">
              <Icon name="plus" className="h-4 w-4 invert" alt="" />
            </button>
          </div>

          <div className="mt-4">
            <TextInput placeholder="Search" right={<Icon name="search" alt="" />} />
          </div>

          <div className="mt-6 flex items-center justify-between border-b border-[color:var(--color-border)] text-xs font-extrabold text-[color:var(--color-muted)]">
            {(['All', 'Personal', 'Teams'] as const).map((t) => {
              const active = tab === t
              return (
                <button
                  key={t}
                  className={cn('relative flex-1 py-4 text-center transition-colors duration-150', active ? 'text-[color:var(--color-primary)]' : 'hover:text-[color:var(--color-primary)]')}
                  onClick={() => setTab(t)}
                >
                  {t}
                  {active ? <span className="absolute bottom-0 left-1/2 h-0.5 w-20 -translate-x-1/2 bg-[color:var(--color-primary)]" /> : null}
                </button>
              )
            })}
          </div>

          <div className="mt-4 divide-y divide-[color:var(--color-border)]">
            {threads.map((t) => (
              <button
                key={t.name}
                className={cn('flex w-full gap-4 px-2 py-5 text-left', t.selected ? 'rounded-2xl bg-[#F4F6FF]' : 'hover:bg-[#FBFBFE]')}
              >
                <div className="relative">
                  <div className="h-12 w-12 rounded-full" style={{ backgroundColor: t.bg }} />
                  {t.online ? <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-[#32C26A] ring-2 ring-white" /> : null}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-3">
                    <div className="truncate text-sm font-extrabold text-[color:var(--color-text)]/80">{t.name}</div>
                    <div className="text-[10px] font-semibold text-[color:var(--color-muted)]">{t.time}</div>
                  </div>
                  <div className="mt-1 truncate text-xs font-semibold text-[color:var(--color-muted)]">{t.message}</div>
                </div>
              </button>
            ))}
          </div>
        </aside>

        <section className="surface flex flex-col">
          <div className="flex items-center justify-between border-b border-[color:var(--color-border)] px-8 py-6">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="h-12 w-12 rounded-full bg-[#F3D9FF]" />
                <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-[#32C26A] ring-2 ring-white" />
              </div>
              <div>
                <div className="text-sm font-extrabold text-[color:var(--color-text)]/80">John Carlio</div>
                <div className="text-[10px] font-semibold text-[color:var(--color-muted)]">Online</div>
              </div>
            </div>
            <div className="flex items-center gap-3 text-[color:var(--color-muted)]">
              <button className="grid h-11 w-11 place-items-center rounded-full bg-[#F4F6FF] hover:opacity-90 transition-opacity">
                <Icon name="phone" className="h-4 w-4" alt="" />
              </button>
              <button className="grid h-11 w-11 place-items-center rounded-full bg-[#F4F6FF] hover:opacity-90 transition-opacity">
                <Icon name="video" className="h-4 w-4" alt="" />
              </button>
              <button className="grid h-11 w-11 place-items-center rounded-full bg-[#F4F6FF] hover:opacity-90 transition-opacity">
                <Icon name="dots" className="h-4 w-4" alt="" />
              </button>
            </div>
          </div>

          <div className="flex-1 space-y-6 overflow-auto px-8 py-8">
            <div className="flex justify-start">
              <div className="max-w-[420px] rounded-2xl bg-[#5C8DFF] px-6 py-4 text-sm font-semibold text-white">
                Lorem Ipsum is simply
              </div>
            </div>
            <div className="flex justify-start">
              <div className="max-w-[520px] rounded-2xl bg-[#5C8DFF] px-6 py-4 text-sm font-semibold text-white">
                Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                <div className="mt-2 text-right text-[10px] font-bold text-white/70">09:02 PM</div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="h-9 w-9 rounded-full bg-[#F3D9FF]" />
              <div className="flex-1" />
            </div>

            <div className="flex items-center justify-end gap-6">
              <div className="flex items-center gap-6 rounded-2xl bg-[#FBFBFE] p-4">
                <img src="./assets/images/dashboard-preview.png" alt="" className="h-36 w-48 rounded-2xl object-cover" loading="lazy" />
                <img src="./assets/images/chat-preview.png" alt="" className="h-36 w-48 rounded-2xl object-cover" loading="lazy" />
              </div>
            </div>

            <div className="flex justify-end">
              <div className="max-w-[520px] rounded-2xl bg-[#5C8DFF] px-6 py-4 text-sm font-semibold text-white">
                Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                <div className="mt-2 text-right text-[10px] font-bold text-white/70">09:04 PM</div>
              </div>
            </div>
          </div>

          <div className="border-t border-[color:var(--color-border)] px-8 py-5">
            <div className="flex items-center gap-4 rounded-2xl bg-[#FBFBFE] px-5">
              <button className="text-[color:var(--color-muted)]">
                <Icon name="attach" className="h-4 w-4" alt="" />
              </button>
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type a message..."
                className="h-14 flex-1 bg-transparent text-sm font-semibold text-[color:var(--color-text)]/80 outline-none placeholder:text-[color:var(--color-muted)]"
              />
              <button className="text-[color:var(--color-muted)]">
                <Icon name="smile" className="h-4 w-4" alt="" />
              </button>
              <button
                className="grid h-10 w-10 place-items-center rounded-xl bg-[color:var(--color-primary)] text-white hover:bg-[color:var(--color-primary-600)] transition-colors duration-150"
                aria-label="Send"
              >
                <Icon name="send" className="h-4 w-4 invert" alt="" />
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

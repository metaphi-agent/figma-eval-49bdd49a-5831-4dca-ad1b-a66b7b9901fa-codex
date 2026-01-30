import { NavLink } from 'react-router-dom'
import { cn } from '../../lib/cn'
import { Icon } from '../ui/Icon'

type Item = {
  to: string
  label: string
  icon: Parameters<typeof Icon>[0]['name']
  badge?: string
}

const navItems: Item[] = [
  { to: '/', label: 'Dashboard', icon: 'grid' },
  { to: '/analytics/products', label: 'Analytics', icon: 'analytics' },
  { to: '/invoice', label: 'Invoice', icon: 'invoice' },
  { to: '/schedule', label: 'Schedule', icon: 'clock' },
  { to: '/calendar', label: 'Calendar', icon: 'calendar' },
  { to: '/messages', label: 'Messages', icon: 'message', badge: '49' },
  { to: '/notification', label: 'Notification', icon: 'bell' },
  { to: '/settings', label: 'Settings', icon: 'settings' },
]

export function Sidebar() {
  return (
    <aside className="sticky top-0 flex h-screen w-[218px] flex-col bg-white">
      <div className="flex items-center gap-3 px-8 py-7">
        <div className="grid h-10 w-10 place-items-center rounded-full bg-[color:var(--color-primary)]">
          <Icon name="logo" className="h-8 w-8" alt="Base" />
        </div>
        <div className="text-lg font-extrabold tracking-tight">Base</div>
      </div>

      <nav className="flex-1 px-5">
        <ul className="space-y-2">
          {navItems.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                className={({ isActive }) =>
                  cn(
                    'flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold',
                    isActive ? 'text-[color:var(--color-primary)]' : 'text-[color:var(--color-muted)]',
                    'hover:bg-[#F7F8FF] hover:text-[color:var(--color-primary)] transition-colors duration-150'
                  )
                }
              >
                <span className="grid h-8 w-8 place-items-center">
                  <Icon name={item.icon} className="h-5 w-5" alt="" />
                </span>
                <span className="flex-1">{item.label}</span>
                {item.badge ? (
                  <span className="ml-2 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#FF4D4F] px-1.5 text-[10px] font-extrabold text-white">
                    {item.badge}
                  </span>
                ) : null}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className="px-6 pb-6">
        <div className="rounded-3xl bg-[#F4F6FF] p-6">
          <div className="mx-auto mb-4 h-24 w-24 rounded-2xl bg-gradient-to-br from-[#5B5BF0] to-[#77A7FF]" />
          <button className="h-10 w-full rounded-xl bg-[color:var(--color-primary)] text-sm font-bold text-white hover:bg-[color:var(--color-primary-600)] transition-colors duration-150">
            Upgrade Now
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between px-6 pb-6">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-full bg-gradient-to-br from-[#FECACA] to-[#FDE68A]" />
          <div>
            <div className="text-xs font-extrabold text-[color:var(--color-text)]/90">Easin Arafat</div>
            <div className="text-[10px] font-semibold text-[color:var(--color-muted)]">Free Account</div>
          </div>
        </div>
        <div className="grid h-10 w-10 place-items-center rounded-full bg-white text-[color:var(--color-muted)]">
          <span className="text-lg">›</span>
        </div>
      </div>
    </aside>
  )
}


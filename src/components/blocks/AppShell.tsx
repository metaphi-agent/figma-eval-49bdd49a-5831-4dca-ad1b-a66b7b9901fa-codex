import { Outlet } from 'react-router-dom'
import { Sidebar } from './Sidebar'

export function AppShell() {
  return (
    <div className="min-h-screen bg-[color:var(--color-bg)]">
      <div className="mx-auto flex w-full max-w-[1440px]">
        <Sidebar />
        <main className="flex-1 px-7 py-10">
          <Outlet />
        </main>
      </div>
    </div>
  )
}


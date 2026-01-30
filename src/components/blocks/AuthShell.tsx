import { cn } from '../../lib/cn'
import type React from 'react'

export function AuthShell({
  title,
  children,
  illustrationSrc,
}: {
  title: string
  children: React.ReactNode
  illustrationSrc: string
}) {
  return (
    <div className="min-h-screen bg-[color:var(--color-bg)]">
      <div className="mx-auto grid min-h-screen max-w-[1440px] grid-cols-[448px_1fr]">
        <div className="flex flex-col items-center justify-center bg-white px-12">
          <div className="mb-8 text-center">
            <img src="./assets/logo-figma.svg" alt="Base" className="mx-auto h-20 w-20" />
            <h1 className="mt-6 text-2xl font-extrabold">{title}</h1>
          </div>
          <div className="w-full max-w-[360px]">{children}</div>
        </div>
        <div className={cn('relative flex items-center justify-center')}>
          <img
            src={illustrationSrc}
            alt=""
            className="h-auto w-[820px] max-w-full select-none"
            loading="lazy"
          />
        </div>
      </div>
    </div>
  )
}

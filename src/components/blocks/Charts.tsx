import { cn } from '../../lib/cn'

export function LineChartCard() {
  return (
    <section className="surface p-6">
      <div className="flex items-center justify-between">
        <div className="text-sm font-extrabold text-[color:var(--color-text)]/70">Reports</div>
        <button className="grid h-9 w-9 place-items-center rounded-xl text-[color:var(--color-muted)] hover:bg-[#F7F8FF] transition-colors duration-150">
          <span className="text-xl leading-none">…</span>
        </button>
      </div>
      <div className="mt-4 h-[210px] rounded-2xl bg-gradient-to-b from-[#F8F6FF] to-transparent p-4">
        <div className="relative h-full">
          <div className="absolute inset-x-0 top-8 h-px bg-[color:var(--color-border)]" />
          <div className="absolute inset-x-0 top-[82px] h-px bg-[color:var(--color-border)]" />
          <div className="absolute inset-x-0 top-[136px] h-px bg-[color:var(--color-border)]" />
          <svg className="absolute inset-0" viewBox="0 0 600 220" preserveAspectRatio="none">
            <defs>
              <linearGradient id="lineGrad" x1="0" x2="1" y1="0" y2="0">
                <stop offset="0%" stopColor="#4AA4FF" />
                <stop offset="55%" stopColor="#8B5CFF" />
                <stop offset="100%" stopColor="#FF50E6" />
              </linearGradient>
              <filter id="glow" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <path
              d="M0,120 C50,60 90,70 120,90 C155,115 190,40 220,75 C245,105 270,135 300,110 C325,85 350,70 370,95 C390,120 410,170 440,145 C470,120 495,75 520,55 C545,35 565,105 600,45"
              fill="none"
              stroke="url(#lineGrad)"
              strokeWidth="5"
              filter="url(#glow)"
              strokeLinecap="round"
            />
            <circle cx="300" cy="110" r="7" fill="#fff" stroke="#8B5CFF" strokeWidth="4" />
            <line x1="300" y1="110" x2="300" y2="215" stroke="#8B5CFF" strokeDasharray="4 7" strokeWidth="2" opacity="0.55" />
          </svg>

          <div className="absolute left-1/2 top-[55px] -translate-x-1/2 rounded-xl bg-[#0B0B2B] px-5 py-3 text-center text-xs font-bold text-white shadow-[0_15px_35px_rgba(3,2,41,0.22)]">
            <div className="opacity-70">Sales</div>
            <div className="text-sm">2,678</div>
          </div>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-8 gap-2 text-[10px] font-semibold text-[color:var(--color-muted)]">
        {['10am', '11am', '12am', '01am', '02am', '03am', '04am', '05am', '06am', '07am'].map((t) => (
          <div key={t} className="col-span-1 text-center">
            {t}
          </div>
        ))}
      </div>
    </section>
  )
}

export function DonutChartCard() {
  const items = [
    { label: 'Sale', color: '#4B6FFF' },
    { label: 'Distribute', color: '#F7C948' },
    { label: 'Return', color: '#FF8A65' },
  ]

  return (
    <section className="surface p-6">
      <div className="flex items-center justify-between">
        <div className="text-sm font-extrabold text-[color:var(--color-text)]/70">Analytics</div>
        <button className="grid h-9 w-9 place-items-center rounded-xl text-[color:var(--color-muted)] hover:bg-[#F7F8FF] transition-colors duration-150">
          <span className="text-xl leading-none">…</span>
        </button>
      </div>

      <div className="mt-6 grid place-items-center">
        <div className="relative h-[210px] w-[210px]">
          <div className="absolute inset-0 rounded-full bg-[#F3F5FF]" />
          <svg className="absolute inset-0" viewBox="0 0 200 200">
            <g transform="rotate(-90 100 100)">
              <circle cx="100" cy="100" r="78" stroke="#EEF0FF" strokeWidth="18" fill="transparent" />
              <circle
                cx="100"
                cy="100"
                r="78"
                stroke="#4B6FFF"
                strokeWidth="18"
                strokeLinecap="round"
                fill="transparent"
                strokeDasharray={`${78 * 2 * Math.PI * 0.45} ${78 * 2 * Math.PI}`}
                strokeDashoffset="0"
              />
              <circle
                cx="100"
                cy="100"
                r="78"
                stroke="#F7C948"
                strokeWidth="18"
                strokeLinecap="round"
                fill="transparent"
                strokeDasharray={`${78 * 2 * Math.PI * 0.22} ${78 * 2 * Math.PI}`}
                strokeDashoffset={`${-(78 * 2 * Math.PI * 0.45) - 16}`}
              />
              <circle
                cx="100"
                cy="100"
                r="78"
                stroke="#FF8A65"
                strokeWidth="18"
                strokeLinecap="round"
                fill="transparent"
                strokeDasharray={`${78 * 2 * Math.PI * 0.18} ${78 * 2 * Math.PI}`}
                strokeDashoffset={`${-(78 * 2 * Math.PI * (0.45 + 0.22)) - 28}`}
              />
            </g>
          </svg>
          <div className="absolute inset-0 grid place-items-center text-center">
            <div>
              <div className="text-2xl font-extrabold">80%</div>
              <div className="text-xs font-bold text-[color:var(--color-muted)]">Transactions</div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-center gap-8">
        {items.map((it) => (
          <div key={it.label} className="flex items-center gap-2 text-xs font-bold text-[color:var(--color-muted)]">
            <span className={cn('h-3 w-3 rounded-md')} style={{ backgroundColor: it.color }} />
            <span>{it.label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}


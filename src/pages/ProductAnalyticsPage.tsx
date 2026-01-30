import * as React from 'react'
import { PageHeader, DateChip } from '../components/blocks/PageHeader'
import { Button } from '../components/ui/Button'
import { Icon } from '../components/ui/Icon'
import { cn } from '../lib/cn'

function SparkCard({
  iconBg,
  icon,
  title,
  value,
  note,
  color,
}: {
  iconBg: string
  icon: 'grid' | 'invoice'
  title: string
  value: string
  note: string
  color: string
}) {
  return (
    <div className="surface relative overflow-hidden p-6">
      <div className="flex items-start gap-4">
        <div className="grid h-12 w-12 place-items-center rounded-full" style={{ backgroundColor: iconBg }}>
          <Icon name={icon} className="h-5 w-5 text-[color:var(--color-primary)]" alt="" />
        </div>
        <div className="flex-1">
          <div className="text-xs font-extrabold text-[color:var(--color-muted)]">{title}</div>
          <div className="mt-1 text-2xl font-extrabold text-[color:var(--color-text)]/85">{value}</div>
        </div>
        <div className="text-xs font-extrabold text-[#32C26A]">{note}</div>
      </div>
      <svg className="absolute -bottom-6 left-0 right-0 h-24 w-full" viewBox="0 0 600 120" preserveAspectRatio="none">
        <defs>
          <linearGradient id="sparkFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.25" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M0,80 C60,65 110,90 160,70 C210,50 260,65 310,55 C360,45 410,90 460,70 C510,50 555,65 600,40"
          fill="none"
          stroke={color}
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          d="M0,80 C60,65 110,90 160,70 C210,50 260,65 310,55 C360,45 410,90 460,70 C510,50 555,65 600,40 L600,120 L0,120 Z"
          fill="url(#sparkFill)"
        />
      </svg>
    </div>
  )
}

function MonthBars() {
  const rows = [
    { m: 'Jan', v: 23400, c: '#FF8A65' },
    { m: 'Feb', v: 15000, c: '#4B6FFF' },
    { m: 'Mar', v: 30000, c: '#FF8A65' },
    { m: 'Apr', v: 22000, c: '#4B6FFF' },
    { m: 'May', v: 10000, c: '#4B6FFF' },
    { m: 'Jun', v: 23400, c: '#FF8A65' },
    { m: 'Jul', v: 5000, c: '#4B6FFF' },
  ]

  const max = Math.max(...rows.map((r) => r.v))

  return (
    <div className="surface p-6">
      <div className="text-sm font-extrabold text-[color:var(--color-text)]/70">Product Add by Month</div>
      <div className="mt-6 space-y-4">
        {rows.map((r) => (
          <div key={r.m} className="grid grid-cols-[32px_1fr_80px] items-center gap-3 text-xs font-bold text-[color:var(--color-muted)]">
            <div>{r.m}</div>
            <div className="h-3 rounded-full bg-[#F2F3FA]">
              <div className="h-3 rounded-full" style={{ width: `${(r.v / max) * 100}%`, backgroundColor: r.c }} />
            </div>
            <div className="text-right">{r.v.toLocaleString()}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

function SalesDonut() {
  return (
    <div className="surface p-6">
      <div className="flex items-center justify-between">
        <div className="text-sm font-extrabold text-[color:var(--color-text)]/70">Product Sales Analytics</div>
        <button className="grid h-9 w-9 place-items-center rounded-xl text-[color:var(--color-muted)] hover:bg-[#F7F8FF] transition-colors duration-150">
          <Icon name="dots" className="h-4 w-4" alt="" />
        </button>
      </div>
      <div className="mt-7 grid place-items-center">
        <div className="relative h-[190px] w-[190px]">
          <svg className="absolute inset-0" viewBox="0 0 200 200">
            <g transform="rotate(-90 100 100)">
              <circle cx="100" cy="100" r="72" stroke="#EEF0FF" strokeWidth="18" fill="transparent" />
              <circle
                cx="100"
                cy="100"
                r="72"
                stroke="#4B6FFF"
                strokeWidth="18"
                strokeLinecap="round"
                fill="transparent"
                strokeDasharray={`${72 * 2 * Math.PI * 0.58} ${72 * 2 * Math.PI}`}
              />
              <circle
                cx="100"
                cy="100"
                r="72"
                stroke="#F7C948"
                strokeWidth="18"
                strokeLinecap="round"
                fill="transparent"
                strokeDasharray={`${72 * 2 * Math.PI * 0.22} ${72 * 2 * Math.PI}`}
                strokeDashoffset={`${-(72 * 2 * Math.PI * 0.58) - 16}`}
              />
              <circle
                cx="100"
                cy="100"
                r="72"
                stroke="#FF8A65"
                strokeWidth="18"
                strokeLinecap="round"
                fill="transparent"
                strokeDasharray={`${72 * 2 * Math.PI * 0.12} ${72 * 2 * Math.PI}`}
                strokeDashoffset={`${-(72 * 2 * Math.PI * (0.58 + 0.22)) - 30}`}
              />
            </g>
          </svg>
          <div className="absolute inset-0 grid place-items-center">
            <div className="grid h-14 w-14 place-items-center rounded-full bg-[#F4F6FF]">
              <Icon name="analytics" className="h-5 w-5" alt="" />
            </div>
          </div>
        </div>
      </div>
      <div className="mt-6 flex items-center justify-center gap-8 text-xs font-bold text-[color:var(--color-muted)]">
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-md bg-[#4B6FFF]" />
          Total Sales
        </div>
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-md bg-[#F7C948]" />
          Total Order
        </div>
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-md bg-[#FF8A65]" />
          Order Cancel
        </div>
      </div>
    </div>
  )
}

const tableRows = [
  { sn: 1, name: 'Bluetooth Devices', price: '$10', pieces: '34,666 Piece', sales: '$3,46,660' },
  { sn: 2, name: 'Airdot', price: '$15', pieces: '20,000 Piece', sales: '$3,00,000' },
  { sn: 3, name: 'Shoes', price: '$10', pieces: '15,000 Piece', sales: '$1,50,000' },
  { sn: 4, name: 'Kids T-Shirt', price: '$12', pieces: '10,000 Piece', sales: '$1,20,000' },
  { sn: 5, name: 'Smart Watch', price: '$12', pieces: '10,000 Piece', sales: '$1,20,000' },
  { sn: 6, name: 'Girls Top', price: '$12', pieces: '10,000 Piece', sales: '$1,20,000' },
]

export default function ProductAnalyticsPage() {
  const [tab, setTab] = React.useState<'Product' | 'Customer'>('Product')

  return (
    <div>
      <PageHeader
        title="Product Analytics"
        right={
          <>
            <DateChip value="10-06-2021" />
            <DateChip value="10-10-2021" />
          </>
        }
      />

      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex rounded-xl bg-[#F2F3FA] p-1">
            {(['Product', 'Customer'] as const).map((t) => {
              const active = tab === t
              return (
                <button
                  key={t}
                  className={cn(
                    'h-10 rounded-xl px-6 text-xs font-extrabold transition-colors duration-150',
                    active ? 'bg-[color:var(--color-primary)] text-white' : 'text-[color:var(--color-muted)] hover:bg-white'
                  )}
                  onClick={() => setTab(t)}
                >
                  {t}
                </button>
              )
            })}
          </div>
        </div>
        <Button onClick={() => (window.location.hash = '#/analytics/products/new')}>
          <Icon name="plus" className="h-4 w-4 invert" alt="" />
          Add Product
        </Button>
      </div>

      <div className="grid grid-cols-[1fr_1fr_1fr] gap-6">
        <SparkCard iconBg="#EAF2FF" icon="grid" title="Total Product" value="5,00,874" note="+1400 New Added" color="#4B6FFF" />
        <SparkCard iconBg="#FFF1D9" icon="invoice" title="Total Sales" value="2,34,888" note="+1000 Sales Today" color="#F7C948" />
        <MonthBars />
      </div>

      <div className="mt-6 grid grid-cols-[1.65fr_1fr] gap-6">
        <div className="surface p-6">
          <div className="flex items-center justify-between">
            <div className="text-sm font-extrabold text-[color:var(--color-text)]/70">Top Selling Products</div>
            <a href="#/analytics/products" className="text-xs font-extrabold text-[color:var(--color-primary)] hover:underline">
              See More
            </a>
          </div>

          <div className="mt-5 overflow-hidden rounded-2xl border border-[color:var(--color-border)]">
            <div className="grid grid-cols-[70px_1.4fr_0.7fr_1fr_1fr] gap-4 bg-[#FBFBFE] px-6 py-4 text-[11px] font-extrabold text-[color:var(--color-muted)]">
              <div className="flex items-center gap-2">
                SN <Icon name="chevron-down" className="opacity-60" alt="" />
              </div>
              <div className="flex items-center gap-2">
                Name <Icon name="chevron-down" className="opacity-60" alt="" />
              </div>
              <div className="flex items-center gap-2">
                Price <Icon name="chevron-down" className="opacity-60" alt="" />
              </div>
              <div className="flex items-center gap-2">
                Total Order <Icon name="chevron-down" className="opacity-60" alt="" />
              </div>
              <div className="flex items-center gap-2">
                Total Sales <Icon name="chevron-down" className="opacity-60" alt="" />
              </div>
            </div>
            <div className="divide-y divide-[color:var(--color-border)]">
              {tableRows.map((r) => (
                <div key={r.sn} className="grid grid-cols-[70px_1.4fr_0.7fr_1fr_1fr] items-center gap-4 px-6 py-4 text-sm">
                  <div className="flex items-center gap-3">
                    <div className="grid h-8 w-8 place-items-center rounded-full bg-[#FFEFE6] text-[#FF8A65]">
                      <span className="h-2 w-2 rounded-full bg-[#FF8A65]" />
                    </div>
                  </div>
                  <div className="font-semibold text-[color:var(--color-primary)]">{r.name}</div>
                  <div className="font-semibold text-[color:var(--color-text)]/70">{r.price}</div>
                  <div className="font-semibold text-[color:var(--color-text)]/70">{r.pieces}</div>
                  <div className="font-extrabold text-[#32C26A]">{r.sales}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <SalesDonut />
      </div>
    </div>
  )
}


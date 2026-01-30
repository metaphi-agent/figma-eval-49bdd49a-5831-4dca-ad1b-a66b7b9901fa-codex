import { Icon } from '../ui/Icon'

const items = [
  { name: 'NIKE Shoes Black Pattern', price: '$87', imageBg: '#DCE9FF' },
  { name: 'iPhone 12', price: '$987', imageBg: '#D8F0FF' },
]

export function TopSellingProducts() {
  return (
    <section className="surface p-6">
      <div className="flex items-center justify-between">
        <div className="text-sm font-extrabold text-[color:var(--color-text)]/70">Top Selling Products</div>
        <button className="grid h-9 w-9 place-items-center rounded-xl text-[color:var(--color-muted)] hover:bg-[#F7F8FF] transition-colors duration-150">
          <Icon name="dots" className="h-4 w-4" alt="" />
        </button>
      </div>

      <div className="mt-6 divide-y divide-[color:var(--color-border)]">
        {items.map((it, idx) => (
          <div key={it.name} className="flex gap-4 py-5 first:pt-0">
            <div className="h-[62px] w-[78px] rounded-xl" style={{ backgroundColor: it.imageBg }}>
              <div className="h-full w-full rounded-xl bg-[linear-gradient(135deg,rgba(255,255,255,0.65),rgba(255,255,255,0.1))]" />
            </div>
            <div className="flex-1">
              <div className="text-sm font-extrabold text-[color:var(--color-text)]/85">{it.name}</div>
              <div className="mt-2 flex items-center gap-1 text-[#F7C948]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Icon key={i} name="star" className="h-4 w-4" alt="" />
                ))}
              </div>
              <div className="mt-2 text-sm font-extrabold text-[color:var(--color-text)]/80">{it.price}</div>
            </div>
            {idx === 0 ? null : null}
          </div>
        ))}
      </div>
    </section>
  )
}


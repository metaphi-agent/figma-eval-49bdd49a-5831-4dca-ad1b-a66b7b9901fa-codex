import { Badge } from '../ui/Badge'
import { Icon } from '../ui/Icon'

const rows = [
  { id: '#876364', name: 'Camera Lens', price: '$178', orders: '325', total: '$1,46,660', status: 'Shipped' as const },
  { id: '#876368', name: 'Black Sleep Dress', price: '$14', orders: '53', total: '$46,660', status: 'Pending' as const },
  { id: '#876412', name: 'Argan Oil', price: '$21', orders: '78', total: '$3,46,676', status: 'Processing' as const },
  { id: '#876621', name: 'EAU De Parfum', price: '$32', orders: '98', total: '$3,46,981', status: 'Shipped' as const },
]

export function RecentOrders() {
  return (
    <section className="surface p-6">
      <div className="flex items-center justify-between">
        <div className="text-sm font-extrabold text-[color:var(--color-text)]/70">Recent Orders</div>
        <button className="grid h-9 w-9 place-items-center rounded-xl text-[color:var(--color-muted)] hover:bg-[#F7F8FF] transition-colors duration-150">
          <Icon name="dots" className="h-4 w-4" alt="" />
        </button>
      </div>

      <div className="mt-5 overflow-hidden rounded-2xl border border-[color:var(--color-border)] bg-white">
        <div className="grid grid-cols-[130px_1.6fr_0.9fr_1fr_1fr] gap-4 bg-[#FBFBFE] px-6 py-4 text-[11px] font-extrabold text-[color:var(--color-muted)]">
          <div className="flex items-center gap-2">
            <span>Tracking no</span>
            <Icon name="chevron-down" className="h-4 w-4 opacity-60" alt="" />
          </div>
          <div className="flex items-center gap-2">
            <span>Product Name</span>
            <Icon name="chevron-down" className="h-4 w-4 opacity-60" alt="" />
          </div>
          <div className="flex items-center gap-2">
            <span>Price</span>
            <Icon name="chevron-down" className="h-4 w-4 opacity-60" alt="" />
          </div>
          <div className="flex items-center gap-2">
            <span>Total Order</span>
            <Icon name="chevron-down" className="h-4 w-4 opacity-60" alt="" />
          </div>
          <div className="text-right">Total Amount</div>
        </div>

        <div className="divide-y divide-[color:var(--color-border)]">
          {rows.map((r) => (
            <div key={r.id} className="grid grid-cols-[130px_1.6fr_0.9fr_1fr_1fr] items-center gap-4 px-6 py-4 text-sm">
              <div className="font-semibold text-[color:var(--color-text)]/80">{r.id}</div>
              <div className="flex items-center gap-3">
                <div className="grid h-9 w-9 place-items-center rounded-xl bg-[#F4F6FF]">
                  <span className="h-2 w-2 rounded-full bg-[color:var(--color-primary)]" />
                </div>
                <div className="font-semibold text-[color:var(--color-text)]/80">{r.name}</div>
              </div>
              <div className="font-semibold text-[color:var(--color-text)]/70">{r.price}</div>
              <div>
                <Badge variant="blue" className="px-3 py-1.5">
                  {r.orders}
                </Badge>
              </div>
              <div className="text-right font-semibold text-[color:var(--color-text)]/70">{r.total}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}


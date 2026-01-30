import { DateChip, PageHeader } from '../components/blocks/PageHeader'
import { DonutChartCard, LineChartCard } from '../components/blocks/Charts'
import { RecentOrders } from '../components/blocks/RecentOrders'
import { TopSellingProducts } from '../components/blocks/TopSellingProducts'
import { Icon } from '../components/ui/Icon'

function StatCard({
  iconBg,
  icon,
  value,
  label,
}: {
  iconBg: string
  icon: 'grid' | 'analytics' | 'invoice' | 'message'
  value: string
  label: string
}) {
  return (
    <div className="surface flex items-center gap-4 px-6 py-5">
      <div className="grid h-12 w-12 place-items-center rounded-full" style={{ backgroundColor: iconBg }}>
        <Icon name={icon} className="h-5 w-5 text-[color:var(--color-primary)]" alt="" />
      </div>
      <div>
        <div className="text-lg font-extrabold text-[color:var(--color-text)]/85">{value}</div>
        <div className="text-xs font-bold text-[color:var(--color-muted)]">{label}</div>
      </div>
    </div>
  )
}

export default function DashboardPage() {
  return (
    <div>
      <PageHeader
        title="Dashboard"
        right={
          <>
            <DateChip value="10-06-2021" />
            <DateChip value="10-10-2021" />
          </>
        }
      />

      <div className="grid grid-cols-4 gap-6">
        <StatCard iconBg="#EAF2FF" icon="analytics" value="178+" label="Save Products" />
        <StatCard iconBg="#FFF1D9" icon="invoice" value="20+" label="Stock Products" />
        <StatCard iconBg="#FFE7E6" icon="message" value="190+" label="Sales Products" />
        <StatCard iconBg="#EEF0FF" icon="grid" value="12+" label="Job Application" />
      </div>

      <div className="mt-8 grid grid-cols-[1.65fr_1fr] gap-6">
        <LineChartCard />
        <DonutChartCard />
      </div>

      <div className="mt-8 grid grid-cols-[1.65fr_1fr] gap-6">
        <RecentOrders />
        <TopSellingProducts />
      </div>
    </div>
  )
}


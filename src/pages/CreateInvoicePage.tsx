import { PageHeader } from '../components/blocks/PageHeader'
import { Button } from '../components/ui/Button'
import { Icon } from '../components/ui/Icon'
import { TextInput } from '../components/ui/TextInput'

const items = [
  { name: 'ipod 2021', rate: '$1000', qty: '10 Pcs', amount: '$10,000' },
  { name: 'Apple Macbook', rate: '$1500', qty: '10 Pcs', amount: '$150,000' },
  { name: 'i phone 12', rate: '$885', qty: '10 Pcs', amount: '$8850' },
]

export default function CreateInvoicePage() {
  return (
    <div>
      <PageHeader title="Create New Invoice" />

      <div className="grid grid-cols-2 gap-6">
        <section className="surface p-8">
          <div className="flex justify-center">
            <div className="grid h-28 w-28 place-items-center rounded-full bg-[#F4F5F7] text-[color:var(--color-muted)]">
              <Icon name="invoice" className="h-6 w-6" alt="" />
            </div>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-6">
            <TextInput label="Invoice Id" defaultValue="#876370" />
            <TextInput label="Date" defaultValue="01/12/2021" right={<Icon name="calendar" alt="" />} />
          </div>

          <div className="mt-6 space-y-5">
            <TextInput label="Name" defaultValue="Alison G." />
            <div className="grid grid-cols-2 gap-6">
              <TextInput label="Email" defaultValue="Example@gmail.com" />
              <TextInput label="Address" defaultValue="Street" right={<Icon name="pin" alt="" />} />
            </div>
          </div>

          <div className="mt-8">
            <div className="mb-3 flex items-center justify-between">
              <div className="text-sm font-extrabold text-[color:var(--color-text)]/80">Product Description</div>
              <button className="grid h-10 w-10 place-items-center rounded-xl bg-[color:var(--color-primary)] text-white hover:bg-[color:var(--color-primary-600)] transition-colors duration-150">
                <Icon name="plus" className="h-4 w-4 invert" alt="" />
              </button>
            </div>

            <div className="overflow-hidden rounded-2xl border border-[color:var(--color-border)]">
              <div className="grid grid-cols-[1.4fr_0.8fr_0.8fr_1fr_44px] items-center gap-4 bg-[#FBFBFE] px-5 py-4 text-[11px] font-extrabold text-[color:var(--color-muted)]">
                <div className="flex items-center gap-2">
                  Product Name <Icon name="chevron-down" className="opacity-60" alt="" />
                </div>
                <div className="flex items-center gap-2">
                  Rate <Icon name="chevron-down" className="opacity-60" alt="" />
                </div>
                <div className="flex items-center gap-2">
                  QTY <Icon name="chevron-down" className="opacity-60" alt="" />
                </div>
                <div className="flex items-center gap-2">
                  Amount <Icon name="chevron-down" className="opacity-60" alt="" />
                </div>
                <div />
              </div>
              <div className="divide-y divide-[color:var(--color-border)]">
                {items.map((it) => (
                  <div key={it.name} className="grid grid-cols-[1.4fr_0.8fr_0.8fr_1fr_44px] items-center gap-4 px-5 py-4 text-sm">
                    <div className="font-semibold text-[color:var(--color-primary)]">{it.name}</div>
                    <div className="font-semibold text-[color:var(--color-text)]/70">{it.rate}</div>
                    <div className="font-semibold text-[color:var(--color-text)]/70">{it.qty}</div>
                    <div className="font-extrabold text-[#32C26A]">{it.amount}</div>
                    <button className="grid h-9 w-9 place-items-center rounded-full bg-[#FCE8EA] text-[#FF4D4F] hover:opacity-90 transition-opacity">
                      <Icon name="trash" className="h-4 w-4" alt="" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-6">
            <Button variant="outline" className="justify-center text-[color:var(--color-primary)]">
              Send Invoice
            </Button>
            <Button className="justify-center">Create Invoice</Button>
          </div>
        </section>

        <section className="surface overflow-hidden p-8">
          <div className="flex items-center justify-between">
            <div className="text-lg font-extrabold text-[color:var(--color-text)]/85">Preview</div>
            <div className="flex items-center gap-3 text-[color:var(--color-primary)]">
              <button className="grid h-11 w-11 place-items-center rounded-full bg-[#F4F6FF] hover:opacity-90 transition-opacity">
                <Icon name="invoice" className="h-4 w-4" alt="" />
              </button>
              <button className="grid h-11 w-11 place-items-center rounded-full bg-[#F4F6FF] hover:opacity-90 transition-opacity">
                <Icon name="grid" className="h-4 w-4" alt="" />
              </button>
            </div>
          </div>
          <div className="mt-6 overflow-hidden rounded-2xl bg-[#FBFBFE] p-4">
            <img src="./assets/images/preview-invoice.png" alt="Invoice preview" className="h-auto w-full" loading="lazy" />
          </div>
        </section>
      </div>
    </div>
  )
}


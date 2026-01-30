import * as React from 'react'
import { Drawer } from '../components/blocks/Drawer'
import { Button } from '../components/ui/Button'
import { Checkbox } from '../components/ui/Checkbox'
import { Icon } from '../components/ui/Icon'
import { TextInput } from '../components/ui/TextInput'
import ProductAnalyticsPage from './ProductAnalyticsPage'

export default function AddProductPage() {
  const [open, setOpen] = React.useState(true)

  return (
    <div>
      <ProductAnalyticsPage />
      <Drawer
        open={open}
        onClose={() => {
          setOpen(false)
          window.location.hash = '#/analytics/products'
        }}
        title="Add a New Product"
      >
        <div className="flex items-center gap-4">
          <div className="grid h-24 w-24 place-items-center rounded-full bg-[#F4F5F7] text-[color:var(--color-muted)]">
            <Icon name="invoice" className="h-6 w-6" alt="" />
          </div>
        </div>

        <div className="mt-8 space-y-5">
          <TextInput label="Product Name" defaultValue="Macbook Pro 2021 14”" />
          <TextInput label="Brand" defaultValue="Apple" right={<Icon name="chevron-down" alt="" />} />
          <div className="grid grid-cols-[1fr_auto] items-end gap-6">
            <TextInput label="Price" defaultValue="$1200" />
            <Checkbox defaultChecked label="Negotiable" />
          </div>
          <label className="block">
            <div className="mb-2 text-xs font-bold text-[color:var(--color-text)]/80">Descriptions</div>
            <textarea
              defaultValue="This the New creation Of apple  This the New creation Of apple  This the New creation Of apple This the New creation Of apple."
              className="h-28 w-full rounded-xl bg-[#F4F5F7] p-4 text-sm text-[color:var(--color-text)]/80 outline-none focus:ring-2 focus:ring-[color:var(--color-primary)]/25"
            />
          </label>
        </div>

        <div className="mt-8">
          <Button className="w-full justify-center" size="lg">
            <Icon name="invoice" className="h-4 w-4 invert" alt="" />
            Save Product
          </Button>
        </div>
      </Drawer>
    </div>
  )
}


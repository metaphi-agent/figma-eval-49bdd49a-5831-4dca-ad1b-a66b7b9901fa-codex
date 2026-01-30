import * as React from 'react'
import { Drawer } from '../components/blocks/Drawer'
import { Button } from '../components/ui/Button'
import { Icon } from '../components/ui/Icon'
import { TextInput } from '../components/ui/TextInput'
import CustomerListPage from './CustomerListPage'

export default function AddCustomerPage() {
  const [open, setOpen] = React.useState(true)

  return (
    <div>
      <CustomerListPage />
      <Drawer
        open={open}
        onClose={() => {
          setOpen(false)
          window.location.hash = '#/customers'
        }}
        title="Add Customer"
      >
        <div className="flex justify-center">
          <div className="grid h-28 w-28 place-items-center rounded-full bg-[#F4F5F7] text-[color:var(--color-muted)]">
            <Icon name="invoice" className="h-6 w-6" alt="" />
          </div>
        </div>

        <div className="mt-8 space-y-5">
          <TextInput label="First Name" defaultValue="Jhon" />
          <TextInput label="Last Name" defaultValue="Deo" />
          <TextInput label="Email" defaultValue="Example@gmail.com" />
          <TextInput label="Phone Number" defaultValue="33757005467" />
          <TextInput label="Gender" defaultValue="Male" right={<Icon name="chevron-down" alt="" />} />
        </div>

        <div className="mt-8">
          <Button className="w-full justify-center" size="lg">
            Add Customer
          </Button>
        </div>
      </Drawer>
    </div>
  )
}


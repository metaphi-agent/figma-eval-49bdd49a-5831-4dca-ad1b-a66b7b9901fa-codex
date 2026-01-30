import { Button } from '../components/ui/Button'
import { Icon } from '../components/ui/Icon'

export default function ConfirmPage() {
  return (
    <div className="min-h-screen bg-[color:var(--color-bg)]">
      <div className="mx-auto grid min-h-screen place-items-center px-6">
        <div className="surface w-full max-w-[760px] bg-white p-14 text-center">
          <div className="mx-auto grid h-36 w-36 place-items-center rounded-full bg-[#F4F6FF]">
            <div className="grid h-20 w-20 place-items-center rounded-full bg-[color:var(--color-primary)] text-white">
              <Icon name="check" className="h-10 w-10 invert" alt="" />
            </div>
          </div>
          <h1 className="mt-10 text-lg font-extrabold text-[color:var(--color-text)]/80">
            Your account successfully created.
          </h1>
          <div className="mt-8 flex justify-center">
            <Button className="w-40 justify-center" onClick={() => (window.location.hash = '#/')}>
              Go to Home
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

import { cn } from '../../lib/cn'

type IconName =
  | 'logo'
  | 'grid'
  | 'analytics'
  | 'invoice'
  | 'calendar'
  | 'message'
  | 'phone'
  | 'video'
  | 'attach'
  | 'smile'
  | 'send'
  | 'bell'
  | 'settings'
  | 'search'
  | 'plus'
  | 'dots'
  | 'star'
  | 'mail'
  | 'trash'
  | 'edit'
  | 'pin'
  | 'clock'
  | 'check'
  | 'chevron-down'
  | 'user'

const iconPath: Record<IconName, string> = {
  logo: './assets/logo-figma.svg',
  grid: './assets/icons/grid.svg',
  analytics: './assets/icons/analytics.svg',
  invoice: './assets/icons/invoice.svg',
  calendar: './assets/icons/calendar.svg',
  message: './assets/icons/message.svg',
  phone: './assets/icons/phone.svg',
  video: './assets/icons/video.svg',
  attach: './assets/icons/attach.svg',
  smile: './assets/icons/smile.svg',
  send: './assets/icons/send.svg',
  bell: './assets/icons/bell.svg',
  settings: './assets/icons/settings.svg',
  search: './assets/icons/search.svg',
  plus: './assets/icons/plus.svg',
  dots: './assets/icons/dots.svg',
  star: './assets/icons/star.svg',
  mail: './assets/icons/mail.svg',
  trash: './assets/icons/trash.svg',
  edit: './assets/icons/edit.svg',
  pin: './assets/icons/pin.svg',
  clock: './assets/icons/clock.svg',
  check: './assets/icons/check.svg',
  'chevron-down': './assets/icons/chevron-down.svg',
  user: './assets/icons/user.svg',
}

export function Icon({
  name,
  className,
  alt,
}: {
  name: IconName
  className?: string
  alt?: string
}) {
  const src = iconPath[name]
  return <img src={src} alt={alt ?? ''} className={cn('h-4 w-4', className)} />
}

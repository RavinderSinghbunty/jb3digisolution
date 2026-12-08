import { cn } from '@/lib/utils'

function Frame({ title, className, children }: { title: string; className?: string; children: React.ReactNode }) {
  return (
    <div className={cn('overflow-hidden rounded-xl border border-border bg-card shadow-card', className)}>
      <div className="flex items-center gap-2 border-b border-border bg-surface px-4 py-2.5">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="size-2 rounded-full bg-foreground/20" />
          <span className="size-2 rounded-full bg-foreground/20" />
          <span className="size-2 rounded-full bg-foreground/20" />
        </span>
        <span className="truncate font-mono text-[11px] text-muted-foreground">{title}</span>
      </div>
      {children}
    </div>
  )
}

export function SampleBadge() {
  return (
    <span className="inline-flex items-center rounded-full border border-border bg-background px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-muted-foreground shadow-sm">
      Illustrative preview · sample data
    </span>
  )
}

const menuItems = [
  { name: 'Sample Starter', price: '0.00', on: true },
  { name: 'Sample Main', price: '0.00', on: true },
  { name: 'Sample Dessert', price: '0.00', on: false },
  { name: 'Sample Drink', price: '0.00', on: true },
]

export function AdminMockup({ className }: { className?: string }) {
  return (
    <Frame title="RasoiX Admin — Menu" className={className}>
      <div className="flex">
        <ul className="hidden w-32 shrink-0 flex-col gap-1 border-r border-border p-3 text-xs sm:flex">
          {['Menu', 'Pricing', 'Discounts', 'Shifts', 'Tills', 'Terminals'].map((item, i) => (
            <li
              key={item}
              className={cn('rounded-md px-2.5 py-1.5', i === 0 ? 'bg-primary/15 text-primary' : 'text-muted-foreground')}
            >
              {item}
            </li>
          ))}
        </ul>
        <div className="flex flex-1 flex-col gap-3 p-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold">Menu items</span>
            <span className="rounded-md bg-primary px-2.5 py-1 text-[11px] font-medium text-primary-foreground">+ Add item</span>
          </div>
          <ul className="flex flex-col divide-y divide-border rounded-lg border border-border">
            {menuItems.map((item) => (
              <li key={item.name} className="flex items-center justify-between gap-3 px-3 py-2.5 text-xs">
                <span className="truncate">{item.name}</span>
                <span className="flex items-center gap-3">
                  <span className="font-mono text-muted-foreground">{item.price}</span>
                  <span
                    className={cn(
                      'flex h-4 w-7 items-center rounded-full p-0.5',
                      item.on ? 'justify-end bg-primary' : 'justify-start bg-border',
                    )}
                  >
                    <span className="size-3 rounded-full bg-card shadow-sm" />
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Frame>
  )
}

export function PosMockup({ className }: { className?: string }) {
  return (
    <Frame title="RasoiX POS — New order" className={className}>
      <div className="grid grid-cols-5">
        <div className="col-span-3 grid grid-cols-3 gap-2 p-3">
          {['Item A', 'Item B', 'Item C', 'Item D', 'Item E', 'Item F'].map((item, i) => (
            <div
              key={item}
              className={cn(
                'flex aspect-[4/3] items-end rounded-md border p-2 text-[11px]',
                i === 1 ? 'border-primary/50 bg-primary/10' : 'border-border bg-surface',
              )}
            >
              {item}
            </div>
          ))}
        </div>
        <div className="col-span-2 flex flex-col gap-2 border-l border-border p-3 text-[11px]">
          <div className="flex flex-wrap gap-0.5">
            {['Dine-in', 'Takeaway', 'Delivery'].map((t, i) => (
              <span
                key={t}
                className={cn('whitespace-nowrap rounded px-1 py-0.5', i === 0 ? 'bg-primary/15 text-primary' : 'text-muted-foreground')}
              >
                {t}
              </span>
            ))}
          </div>
          <ul className="flex flex-1 flex-col gap-1.5 text-muted-foreground">
            <li className="flex justify-between">
              <span>1 × Item B</span>
              <span className="font-mono">0.00</span>
            </li>
            <li className="flex justify-between">
              <span>2 × Item E</span>
              <span className="font-mono">0.00</span>
            </li>
          </ul>
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-primary" />
            Offline · will sync
          </div>
          <span className="rounded-md bg-primary py-1.5 text-center font-medium text-primary-foreground">Take payment</span>
        </div>
      </div>
    </Frame>
  )
}

export function OrderingMockup({ className }: { className?: string }) {
  return (
    <Frame title="your-restaurant.com/order" className={className}>
      <div className="flex flex-col gap-3 p-4">
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold">Sample Restaurant</span>
          <span className="flex rounded-md border border-border text-[11px]">
            <span className="rounded-l-md bg-primary/15 px-2 py-1 text-primary">Delivery</span>
            <span className="px-2 py-1 text-muted-foreground">Pickup</span>
          </span>
        </div>
        <div className="flex gap-2 text-[11px] text-muted-foreground">
          {['Starters', 'Mains', 'Sides', 'Drinks'].map((c, i) => (
            <span key={c} className={cn(i === 1 && 'text-foreground underline underline-offset-4')}>
              {c}
            </span>
          ))}
        </div>
        <ul className="flex flex-col gap-2">
          {['Menu item one', 'Menu item two'].map((item) => (
            <li key={item} className="flex items-center justify-between rounded-lg border border-border bg-surface p-2.5 text-xs">
              <span className="flex flex-col gap-0.5">
                <span>{item}</span>
                <span className="text-[10px] text-muted-foreground">Short description</span>
              </span>
              <span className="flex size-6 items-center justify-center rounded-md bg-primary text-primary-foreground">+</span>
            </li>
          ))}
        </ul>
        <span className="rounded-md bg-primary py-2 text-center text-xs font-medium text-primary-foreground">
          Continue to checkout
        </span>
      </div>
    </Frame>
  )
}

'use client'

import { cn } from '@/lib/utils'
import type { NavKey } from '@/lib/data'
import { LayoutDashboard, Users, Music, Settings, Radio } from 'lucide-react'

const items: { key: NavKey; label: string; icon: typeof LayoutDashboard }[] = [
  { key: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { key: 'artists', label: 'Artist Insights', icon: Users },
  { key: 'longevity', label: 'Song Longevity', icon: Music },
  { key: 'settings', label: 'Settings', icon: Settings },
]

export function Sidebar({
  active,
  onChange,
}: {
  active: NavKey
  onChange: (key: NavKey) => void
}) {
  return (
    <aside className="hidden w-64 shrink-0 flex-col border-r border-sidebar-border bg-sidebar lg:flex">
      <div className="flex items-center gap-3 px-6 py-5">
        <div className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-[0_0_20px_-2px_var(--primary)]">
          <Radio className="size-5" />
        </div>
        <div className="leading-tight">
          <p className="text-sm font-semibold tracking-tight">Chartwave</p>
          <p className="text-xs text-muted-foreground">Hot 100 Analytics</p>
        </div>
      </div>

      <nav className="flex flex-1 flex-col gap-1 px-3 py-4">
        <p className="px-3 pb-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
          Navigation
        </p>
        {items.map(({ key, label, icon: Icon }) => {
          const isActive = active === key
          return (
            <button
              key={key}
              onClick={() => onChange(key)}
              aria-current={isActive ? 'page' : undefined}
              className={cn(
                'group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                isActive
                  ? 'bg-primary/15 text-foreground ring-1 ring-inset ring-primary/40'
                  : 'text-muted-foreground hover:bg-sidebar-accent hover:text-foreground',
              )}
            >
              <Icon
                className={cn(
                  'size-4.5 transition-colors',
                  isActive ? 'text-primary' : 'text-muted-foreground group-hover:text-foreground',
                )}
              />
              {label}
            </button>
          )
        })}
      </nav>

      <div className="m-3 rounded-xl border border-sidebar-border bg-gradient-to-b from-primary/10 to-accent/10 p-4">
        <p className="text-sm font-medium">63 years of data</p>
        <p className="mt-1 text-xs text-muted-foreground">
          1958–2021 · 330K weekly rankings analyzed in real time.
        </p>
      </div>
    </aside>
  )
}

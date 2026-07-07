'use client'

import { Input } from '@/components/ui/input'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Search, Bell } from 'lucide-react'

export function TopHeader({ title }: { title: string }) {
  return (
    <header className="sticky top-0 z-20 flex items-center gap-3 border-b border-border bg-background/80 px-4 py-3 backdrop-blur-md md:px-6">
      <div>
        <h1 className="text-balance text-lg font-semibold tracking-tight md:text-xl">{title}</h1>
      </div>

      <div className="relative ml-auto hidden w-full max-w-sm items-center sm:flex">
        <Search className="pointer-events-none absolute left-3 size-4 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Search songs or artists..."
          aria-label="Search songs or artists"
          className="border-input bg-card pl-9 focus-visible:ring-primary/50"
        />
      </div>

      <button
        type="button"
        aria-label="Notifications"
        className="relative inline-flex size-9 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground transition-colors hover:text-foreground"
      >
        <Bell className="size-4.5" />
        <span className="absolute right-2 top-2 size-2 rounded-full bg-accent shadow-[0_0_8px_1px_var(--accent)]" />
      </button>

      <button
        type="button"
        aria-label="Open profile menu"
        className="flex items-center gap-2 rounded-lg p-0.5 transition-opacity hover:opacity-90"
      >
        <Avatar className="size-9 ring-2 ring-primary/40">
          <AvatarImage src="/analyst-avatar.png" alt="" />
          <AvatarFallback className="bg-primary/20 text-primary">AR</AvatarFallback>
        </Avatar>
        <div className="hidden text-left leading-tight md:block">
          <p className="text-sm font-medium">Ava Reyes</p>
          <p className="text-xs text-muted-foreground">Music Analyst</p>
        </div>
      </button>
    </header>
  )
}

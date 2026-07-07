import { Card } from '@/components/ui/card'
import { kpis } from '@/lib/data'
import { TrendingUp, ListMusic, Users, Clock } from 'lucide-react'

const icons = [ListMusic, Users, Users, Clock]

export function KpiCards() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {kpis.map((kpi, i) => {
        const Icon = icons[i] ?? ListMusic
        return (
          <Card
            key={kpi.label}
            className="relative gap-0 overflow-hidden border-border bg-card p-5"
          >
            <div className="pointer-events-none absolute -right-6 -top-6 size-24 rounded-full bg-primary/10 blur-2xl" />
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground">{kpi.label}</p>
              <span className="flex size-8 items-center justify-center rounded-lg bg-primary/15 text-primary">
                <Icon className="size-4" />
              </span>
            </div>
            <p className="mt-3 text-3xl font-semibold tracking-tight">{kpi.value}</p>
            <p className="mt-1 text-xs text-muted-foreground">{kpi.sub}</p>
            <div className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-accent">
              <TrendingUp className="size-3.5" />
              {kpi.delta}
            </div>
          </Card>
        )
      })}
    </div>
  )
}

import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { longestRunning } from '@/lib/data'
import { Clock } from 'lucide-react'

const maxWeeks = longestRunning[0].weeks

export function LongevityList() {
  return (
    <Card className="border-border bg-card">
      <CardHeader>
        <CardTitle>Longest-Running Songs</CardTitle>
        <CardDescription>Cumulative weeks spent on the Billboard Hot 100.</CardDescription>
      </CardHeader>
      <ul className="flex flex-col divide-y divide-border">
        {longestRunning.map((s, i) => (
          <li key={s.song} className="flex items-center gap-4 px-6 py-3">
            <span className="w-5 shrink-0 font-mono text-sm text-muted-foreground">{i + 1}</span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">{s.song}</p>
              <p className="truncate text-xs text-muted-foreground">
                {s.artist} · {s.year} · peak #{s.peak}
              </p>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-secondary">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-accent to-primary"
                  style={{ width: `${(s.weeks / maxWeeks) * 100}%` }}
                />
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-1.5 text-sm font-semibold tabular-nums">
              <Clock className="size-3.5 text-accent" />
              {s.weeks}
              <span className="text-xs font-normal text-muted-foreground">wks</span>
            </div>
          </li>
        ))}
      </ul>
    </Card>
  )
}

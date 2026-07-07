import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { summary } from '@/lib/data'

const toggles = [
  { label: 'Dark mode', desc: 'Neon dark theme optimized for long analysis sessions.', on: true },
  { label: 'Weekly chart digest', desc: 'Email summary of notable movers each Monday.', on: true },
  { label: 'Streaming-era weighting', desc: 'Adjust longevity metrics for post-2013 charts.', on: false },
  { label: 'Include featured artists', desc: 'Count featured credits toward artist totals.', on: true },
]

function Toggle({ on }: { on: boolean }) {
  return (
    <span
      aria-hidden
      className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${
        on ? 'bg-primary' : 'bg-secondary'
      }`}
    >
      <span
        className={`inline-block size-5 rounded-full bg-background transition-transform ${
          on ? 'translate-x-5' : 'translate-x-0.5'
        }`}
      />
    </span>
  )
}

export function SettingsView() {
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <Card className="border-border bg-card lg:col-span-2">
        <CardHeader>
          <CardTitle>Preferences</CardTitle>
          <CardDescription>Control how metrics are calculated and displayed.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col">
          {toggles.map((t, i) => (
            <div key={t.label}>
              {i > 0 && <Separator className="bg-border" />}
              <div className="flex items-center justify-between gap-4 py-4">
                <div>
                  <p className="text-sm font-medium">{t.label}</p>
                  <p className="text-xs text-muted-foreground">{t.desc}</p>
                </div>
                <Toggle on={t.on} />
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card className="border-border bg-card">
        <CardHeader>
          <CardTitle>Dataset</CardTitle>
          <CardDescription>Billboard Hot 100 historical archive.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-3 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Coverage</span>
            <span className="font-medium">
              {summary.startDate} – {summary.endDate}
            </span>
          </div>
          <Separator className="bg-border" />
          <div className="flex justify-between">
            <span className="text-muted-foreground">Total entries</span>
            <span className="font-mono">{summary.totalEntries.toLocaleString()}</span>
          </div>
          <Separator className="bg-border" />
          <div className="flex justify-between">
            <span className="text-muted-foreground">Unique songs</span>
            <span className="font-mono">{summary.uniqueSongs.toLocaleString()}</span>
          </div>
          <Separator className="bg-border" />
          <div className="flex justify-between">
            <span className="text-muted-foreground">Tracked artists</span>
            <span className="font-mono">{summary.uniqueArtists.toLocaleString()}</span>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

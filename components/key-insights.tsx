import { Card } from '@/components/ui/card'
import { keyInsights } from '@/lib/data'
import { Lightbulb, ArrowUpRight } from 'lucide-react'

export function KeyInsights() {
  return (
    <section aria-labelledby="insights-heading">
      <div className="mb-3 flex items-center gap-2">
        <span className="flex size-6 items-center justify-center rounded-md bg-primary/15 text-primary">
          <Lightbulb className="size-3.5" />
        </span>
        <h2 id="insights-heading" className="text-sm font-medium text-muted-foreground">
          What to notice first
        </h2>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {keyInsights.map((insight) => {
          const accent = insight.tone === 'accent' ? 'text-accent' : 'text-primary'
          const bar = insight.tone === 'accent' ? 'bg-accent' : 'bg-primary'
          return (
            <Card
              key={insight.title}
              className="relative gap-0 overflow-hidden border-border bg-card p-5"
            >
              <div className={`absolute inset-y-0 left-0 w-1 ${bar}`} />
              <div className="flex items-start justify-between gap-3">
                <p className="text-pretty text-base font-semibold leading-snug">
                  {insight.title}
                </p>
                <span className={`inline-flex items-center whitespace-nowrap text-lg font-bold ${accent}`}>
                  {insight.metric}
                  <ArrowUpRight className="ml-0.5 size-4" />
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {insight.detail}
              </p>
            </Card>
          )
        })}
      </div>
    </section>
  )
}

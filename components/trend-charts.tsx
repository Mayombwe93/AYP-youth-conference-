'use client'

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  XAxis,
  YAxis,
} from 'recharts'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart'
import { entriesByDecade, numberOnesByDecade } from '@/lib/data'

const entriesConfig = {
  entries: { label: 'Chart entries', color: 'var(--chart-1)' },
} satisfies ChartConfig

const runConfig = {
  avgRun: { label: 'Avg. weeks on chart', color: 'var(--chart-2)' },
} satisfies ChartConfig

const numberOneConfig = {
  hits: { label: 'New #1 songs', color: 'var(--chart-4)' },
} satisfies ChartConfig

export function EntriesTrendChart() {
  return (
    <Card className="border-border bg-card">
      <CardHeader>
        <CardTitle>Chart Activity by Decade</CardTitle>
        <CardDescription>
          Weekly Hot 100 rankings logged from 1958 to 2021.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={entriesConfig} className="h-[280px] w-full">
          <AreaChart data={entriesByDecade} margin={{ left: 4, right: 8, top: 8 }}>
            <defs>
              <linearGradient id="fillEntries" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--color-entries)" stopOpacity={0.5} />
                <stop offset="100%" stopColor="var(--color-entries)" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} stroke="var(--border)" />
            <XAxis
              dataKey="decade"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              className="text-xs"
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              width={44}
              tickFormatter={(v) => `${v / 1000}K`}
              className="text-xs"
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="line" />}
            />
            <Area
              dataKey="entries"
              type="monotone"
              stroke="var(--color-entries)"
              strokeWidth={2}
              fill="url(#fillEntries)"
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}

export function NumberOnesChart() {
  return (
    <Card className="border-border bg-card">
      <CardHeader>
        <CardTitle>New #1 Hits per Decade</CardTitle>
        <CardDescription>
          Faster turnover in early decades; longer runs today mean fewer chart-toppers.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={numberOneConfig} className="h-[280px] w-full">
          <BarChart data={numberOnesByDecade} margin={{ left: 4, right: 8, top: 8 }}>
            <CartesianGrid vertical={false} stroke="var(--border)" />
            <XAxis
              dataKey="decade"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              className="text-xs"
            />
            <YAxis tickLine={false} axisLine={false} tickMargin={8} width={32} className="text-xs" />
            <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
            <Bar dataKey="hits" fill="var(--color-hits)" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}

export function AvgRunChart() {
  return (
    <Card className="border-border bg-card">
      <CardHeader>
        <CardTitle>Average Chart Longevity</CardTitle>
        <CardDescription>
          The streaming era stretched the typical song&apos;s stay from ~8 to ~13 weeks.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={runConfig} className="h-[240px] w-full">
          <LineChart data={entriesByDecade} margin={{ left: 4, right: 12, top: 8 }}>
            <CartesianGrid vertical={false} stroke="var(--border)" />
            <XAxis
              dataKey="decade"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              className="text-xs"
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              width={32}
              domain={[6, 14]}
              className="text-xs"
            />
            <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="line" />} />
            <Line
              dataKey="avgRun"
              type="monotone"
              stroke="var(--color-avgRun)"
              strokeWidth={2.5}
              dot={{ fill: 'var(--color-avgRun)', r: 3 }}
              activeDot={{ r: 5 }}
            />
          </LineChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}

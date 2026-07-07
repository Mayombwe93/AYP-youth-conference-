'use client'

import { useState } from 'react'
import type { NavKey } from '@/lib/data'
import { Sidebar } from '@/components/sidebar'
import { TopHeader } from '@/components/top-header'
import { KpiCards } from '@/components/kpi-cards'
import { KeyInsights } from '@/components/key-insights'
import {
  AvgRunChart,
  EntriesTrendChart,
  NumberOnesChart,
} from '@/components/trend-charts'
import { TopArtists } from '@/components/top-artists'
import { LongevityList } from '@/components/longevity-list'
import { SettingsView } from '@/components/settings-view'

const titles: Record<NavKey, string> = {
  dashboard: 'Dashboard Overview',
  artists: 'Artist Insights',
  longevity: 'Song Longevity',
  settings: 'Settings',
}

export function Dashboard() {
  const [active, setActive] = useState<NavKey>('dashboard')

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      <Sidebar active={active} onChange={setActive} />

      <div className="flex min-w-0 flex-1 flex-col">
        <TopHeader title={titles[active]} />

        <main className="flex-1 space-y-6 p-4 md:p-6">
          {active === 'dashboard' && (
            <>
              <KeyInsights />
              <KpiCards />
              <div className="grid gap-4 lg:grid-cols-2">
                <EntriesTrendChart />
                <NumberOnesChart />
              </div>
              <div className="grid gap-4 lg:grid-cols-3">
                <div className="lg:col-span-2">
                  <TopArtists />
                </div>
                <LongevityList />
              </div>
            </>
          )}

          {active === 'artists' && (
            <>
              <KpiCards />
              <TopArtists />
            </>
          )}

          {active === 'longevity' && (
            <div className="grid gap-4 lg:grid-cols-2">
              <AvgRunChart />
              <LongevityList />
            </div>
          )}

          {active === 'settings' && <SettingsView />}
        </main>
      </div>
    </div>
  )
}

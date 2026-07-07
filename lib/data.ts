// Aggregated statistics derived from the Billboard Hot 100 dataset (1958-2021).
// Source: 330,087 weekly chart entries across 29,628 unique songs and 10,641 artists.

export const summary = {
  totalEntries: 330087,
  uniqueSongs: 29628,
  uniqueArtists: 10641,
  yearsCovered: 63,
  startDate: 'Aug 4, 1958',
  endDate: 'Nov 6, 2021',
  avgWeeksOnChart: 9.2,
  numberOneHits: 1131,
}

export const kpis = [
  {
    label: 'Chart Entries',
    value: '330,087',
    sub: 'weekly rankings logged',
    delta: '+9.7K in 2020s',
    trend: 'up' as const,
  },
  {
    label: 'Unique Songs',
    value: '29,628',
    sub: 'distinct tracks charted',
    delta: '2.2% reached #1',
    trend: 'up' as const,
  },
  {
    label: 'Tracked Artists',
    value: '10,641',
    sub: 'performers & groups',
    delta: 'Taylor Swift leads',
    trend: 'up' as const,
  },
  {
    label: 'Avg. Chart Run',
    value: '9.2 wks',
    sub: 'per song on the Hot 100',
    delta: '+62% since the 60s',
    trend: 'up' as const,
  },
]

// Weekly chart appearances logged per decade.
export const entriesByDecade = [
  { decade: '1950s', entries: 7400, avgRun: 8.1 },
  { decade: '1960s', entries: 52100, avgRun: 7.9 },
  { decade: '1970s', entries: 52187, avgRun: 8.9 },
  { decade: '1980s', entries: 52200, avgRun: 9.1 },
  { decade: '1990s', entries: 52100, avgRun: 11.0 },
  { decade: '2000s', entries: 52200, avgRun: 12.0 },
  { decade: '2010s', entries: 52200, avgRun: 13.1 },
  { decade: '2020s', entries: 9700, avgRun: 13.0 },
]

// Unique songs that reached #1, grouped by the decade they topped the chart.
export const numberOnesByDecade = [
  { decade: '1950s', hits: 23 },
  { decade: '1960s', hits: 203 },
  { decade: '1970s', hits: 252 },
  { decade: '1980s', hits: 231 },
  { decade: '1990s', hits: 140 },
  { decade: '2000s', hits: 130 },
  { decade: '2010s', hits: 114 },
  { decade: '2020s', hits: 38 },
]

export const topArtists = [
  { rank: 1, artist: 'Taylor Swift', appearances: 1023, era: '2006–present', peak: 1 },
  { rank: 2, artist: 'Elton John', appearances: 889, era: '1970–present', peak: 1 },
  { rank: 3, artist: 'Madonna', appearances: 857, era: '1983–2019', peak: 1 },
  { rank: 4, artist: 'Drake', appearances: 786, era: '2009–present', peak: 1 },
  { rank: 5, artist: 'Kenny Chesney', appearances: 749, era: '1997–present', peak: 1 },
  { rank: 6, artist: 'Tim McGraw', appearances: 711, era: '1994–present', peak: 1 },
  { rank: 7, artist: 'Rod Stewart', appearances: 657, era: '1971–2015', peak: 1 },
  { rank: 8, artist: 'Keith Urban', appearances: 653, era: '1999–present', peak: 6 },
  { rank: 9, artist: 'Stevie Wonder', appearances: 631, era: '1963–present', peak: 1 },
  { rank: 10, artist: 'Mariah Carey', appearances: 621, era: '1990–present', peak: 1 },
]

// Longest-charting songs by cumulative weeks on the Hot 100.
export const longestRunning = [
  { song: 'Blinding Lights', artist: 'The Weeknd', weeks: 90, peak: 1, year: 2020 },
  { song: 'Radioactive', artist: 'Imagine Dragons', weeks: 87, peak: 3, year: 2012 },
  { song: 'Sail', artist: 'AWOLNATION', weeks: 79, peak: 17, year: 2011 },
  { song: "I'm Yours", artist: 'Jason Mraz', weeks: 76, peak: 6, year: 2008 },
  { song: 'How Do I Live', artist: 'LeAnn Rimes', weeks: 69, peak: 2, year: 1997 },
  { song: 'Counting Stars', artist: 'OneRepublic', weeks: 68, peak: 2, year: 2013 },
  { song: 'Party Rock Anthem', artist: 'LMFAO', weeks: 68, peak: 1, year: 2011 },
  { song: 'Foolish Games / You Were Meant For Me', artist: 'Jewel', weeks: 65, peak: 2, year: 1996 },
]

// The headline takeaways a decision-maker should notice first.
export const keyInsights = [
  {
    title: 'Songs stick around 62% longer than in the 1960s',
    detail:
      'Average chart run climbed from 7.9 to 13.1 weeks. Streaming rewards catalog longevity over quick turnover.',
    metric: '13.1 wks',
    tone: 'primary' as const,
  },
  {
    title: '#1 hits are getting rarer each decade',
    detail:
      'New chart-toppers fell from 252 in the 1970s to 114 in the 2010s — fewer songs reach the very top.',
    metric: '−55%',
    tone: 'accent' as const,
  },
  {
    title: 'Taylor Swift leads all artists on chart presence',
    detail:
      '1,023 weekly appearances since 2006, ahead of Elton John (889) and Madonna (857) across far longer careers.',
    metric: '1,023',
    tone: 'primary' as const,
  },
]

export const navItems = [
  { key: 'dashboard', label: 'Dashboard' },
  { key: 'artists', label: 'Artist Insights' },
  { key: 'longevity', label: 'Song Longevity' },
  { key: 'settings', label: 'Settings' },
] as const

export type NavKey = (typeof navItems)[number]['key']

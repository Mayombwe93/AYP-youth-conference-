import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { topArtists } from '@/lib/data'

const maxAppearances = topArtists[0].appearances

export function TopArtists() {
  return (
    <Card className="border-border bg-card">
      <CardHeader>
        <CardTitle>Most Charted Artists</CardTitle>
        <CardDescription>Ranked by total weekly Hot 100 appearances (1958–2021).</CardDescription>
      </CardHeader>
      <Table>
        <TableHeader>
          <TableRow className="border-border hover:bg-transparent">
            <TableHead className="w-10">#</TableHead>
            <TableHead>Artist</TableHead>
            <TableHead className="hidden md:table-cell">Active era</TableHead>
            <TableHead className="w-[38%]">Weekly appearances</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {topArtists.map((a) => (
            <TableRow key={a.artist} className="border-border">
              <TableCell className="font-mono text-muted-foreground">{a.rank}</TableCell>
              <TableCell>
                <div className="flex items-center gap-2 font-medium">
                  {a.artist}
                  {a.peak === 1 && (
                    <Badge
                      variant="outline"
                      className="border-primary/40 bg-primary/10 text-primary"
                    >
                      #1 hit
                    </Badge>
                  )}
                </div>
              </TableCell>
              <TableCell className="hidden text-muted-foreground md:table-cell">{a.era}</TableCell>
              <TableCell>
                <div className="flex items-center gap-3">
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-secondary">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
                      style={{ width: `${(a.appearances / maxAppearances) * 100}%` }}
                    />
                  </div>
                  <span className="w-12 text-right font-mono text-sm tabular-nums">
                    {a.appearances}
                  </span>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Card>
  )
}

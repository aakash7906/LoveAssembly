import { useState } from 'react'
import { CalendarDays, Heart, TrendingUp, Users } from 'lucide-react'
import { AdminHeader } from '@/components/admin/AdminHeader'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { Tabs } from '@/components/ui/tabs'
import { REPORT_TIMEFRAMES, TOP_MINISTRIES } from '@/data/adminData'

type TimeframeKey = keyof typeof REPORT_TIMEFRAMES

export function AdminReportsPage() {
  const [timeframe, setTimeframe] = useState<TimeframeKey>('30D')
  const data = REPORT_TIMEFRAMES[timeframe]

  // Build SVG polyline points (width 300, height 100)
  const svgPoints = data.points
    .map((val, idx) => {
      const x = (idx / (data.points.length - 1)) * 280 + 10
      const y = 95 - (val / 100) * 80
      return `${x},${y}`
    })
    .join(' ')

  const areaPoints = `10,95 ${svgPoints} 290,95`

  return (
    <div className="space-y-5 pb-8">
      <AdminHeader
        title="Reports"
        rightSlot={
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-md text-inverted-foreground">
            <CalendarDays className="h-5 w-5" />
          </span>
        }
      />

      <div className="mx-auto max-w-2xl space-y-5 px-4 sm:px-6 -mt-2">
        <Tabs
          value={timeframe}
          onChange={setTimeframe}
          className="grid w-full grid-cols-4"
          options={[
            { value: '7D', label: '7D' },
            { value: '30D', label: '30D' },
            { value: '3M', label: '3M' },
            { value: '1Y', label: '1Y' },
          ]}
        />

        {/* Overview Trend Chart Card */}
        <Card>
          <CardContent className="p-4 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-secondary">Overview</h2>
              <Badge variant="red">{data.totalLabel}</Badge>
            </div>

            <div className="w-full overflow-hidden rounded-xl bg-muted/50 p-2">
              <svg viewBox="0 0 300 105" className="h-32 w-full" aria-label="Giving trend chart">
                <defs>
                  <linearGradient id="reportArea" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.25" />
                    <stop offset="100%" stopColor="var(--primary)" stopOpacity="0.02" />
                  </linearGradient>
                </defs>
                <polygon points={areaPoints} fill="url(#reportArea)" />
                <polyline
                  fill="none"
                  stroke="var(--primary)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  points={svgPoints}
                />
                {data.points.map((val, idx) => {
                  const x = (idx / (data.points.length - 1)) * 280 + 10
                  const y = 95 - (val / 100) * 80
                  return (
                    <circle
                      key={idx}
                      cx={x}
                      cy={y}
                      r="3.5"
                      fill="var(--card)"
                      stroke="var(--primary)"
                      strokeWidth="2"
                    />
                  )
                })}
              </svg>

              <div className="flex justify-between px-2 pt-1 text-[10px] font-semibold text-muted-foreground">
                {data.labels.map((label) => (
                  <span key={label}>{label}</span>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* 2x1 Growth Cards */}
        <div className="grid grid-cols-2 gap-3">
          <Card>
            <CardContent className="p-4 space-y-2">
              <Users className="h-5 w-5 text-secondary" />
              <div>
                <p className="text-xl font-bold text-secondary">{data.members}</p>
                <p className="flex items-center gap-1 text-[11px] text-muted-foreground">
                  <span>Total Members</span>
                  <span className="inline-flex items-center font-bold text-success">
                    <TrendingUp className="h-3 w-3 mr-0.5" />
                    {data.membersDelta}
                  </span>
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4 space-y-2">
              <Heart className="h-5 w-5 text-primary" />
              <div>
                <p className="text-xl font-bold text-secondary">{data.prayers}</p>
                <p className="flex items-center gap-1 text-[11px] text-muted-foreground">
                  <span>Prayers</span>
                  <span className="inline-flex items-center font-bold text-success">
                    <TrendingUp className="h-3 w-3 mr-0.5" />
                    {data.prayersDelta}
                  </span>
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Top Ministries Breakdown */}
        <div className="space-y-3">
          <h2 className="text-base font-bold text-secondary">Top Ministries</h2>
          <Card>
            <CardContent className="p-4 space-y-3.5">
              {TOP_MINISTRIES.map((ministry) => (
                <div key={ministry.name} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-secondary">{ministry.name}</span>
                    <span className="text-muted-foreground">{ministry.percent}%</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-primary"
                      style={{ width: `${ministry.percent}%` }}
                    />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

"use client"

import { Area, AreaChart, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts"

const data = [
  { date: "يناير", sales: 4000, revenue: 2400 },
  { date: "فبراير", sales: 3000, revenue: 1398 },
  { date: "مارس", sales: 5000, revenue: 9800 },
  { date: "أبريل", sales: 2780, revenue: 3908 },
  { date: "مايو", sales: 1890, revenue: 4800 },
  { date: "يونيو", sales: 2390, revenue: 3800 },
  { date: "يوليو", sales: 3490, revenue: 4300 },
  { date: "أغسطس", sales: 4200, revenue: 5100 },
  { date: "سبتمبر", sales: 3800, revenue: 4600 },
  { date: "أكتوبر", sales: 4500, revenue: 5200 },
  { date: "نوفمبر", sales: 5200, revenue: 6100 },
  { date: "ديسمبر", sales: 6100, revenue: 7200 },
]

export function SalesChart() {
  return (
    <div className="rounded-xl border border-border bg-card p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-card-foreground">نظرة عامة على المبيعات</h3>
          <p className="text-sm text-muted-foreground">أداء المبيعات الشهرية</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-primary" />
            <span className="text-sm text-muted-foreground">المبيعات</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-accent" />
            <span className="text-sm text-muted-foreground">الإيرادات</span>
          </div>
        </div>
      </div>
      <div className="h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="oklch(0.6 0.2 250)" stopOpacity={0.3} />
                <stop offset="95%" stopColor="oklch(0.6 0.2 250)" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="oklch(0.55 0.15 160)" stopOpacity={0.3} />
                <stop offset="95%" stopColor="oklch(0.55 0.15 160)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.22 0 0)" />
            <XAxis dataKey="date" stroke="oklch(0.5 0 0)" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis
              stroke="oklch(0.5 0 0)"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) => `$${value}`}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "oklch(0.14 0 0)",
                border: "1px solid oklch(0.22 0 0)",
                borderRadius: "8px",
                color: "oklch(0.93 0 0)",
              }}
            />
            <Area
              type="monotone"
              dataKey="sales"
              stroke="oklch(0.6 0.2 250)"
              fillOpacity={1}
              fill="url(#colorSales)"
              strokeWidth={2}
            />
            <Area
              type="monotone"
              dataKey="revenue"
              stroke="oklch(0.55 0.15 160)"
              fillOpacity={1}
              fill="url(#colorRevenue)"
              strokeWidth={2}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

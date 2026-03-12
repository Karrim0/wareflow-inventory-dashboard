"use client"

import { MainLayout } from "@/components/layout/main-layout"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { BarChart3, Package, Users, DollarSign, TrendingUp, FileText, Download, Calendar } from "lucide-react"

const reports = [
  {
    id: "sales-summary",
    name: "Sales Summary",
    description: "Overview of sales performance by period",
    icon: BarChart3,
    category: "Sales",
  },
  {
    id: "sales-by-product",
    name: "Sales by Product",
    description: "Product-wise sales breakdown",
    icon: TrendingUp,
    category: "Sales",
  },
  {
    id: "inventory-valuation",
    name: "Inventory Valuation",
    description: "Current stock value by store",
    icon: Package,
    category: "Inventory",
  },
  {
    id: "stock-movements",
    name: "Stock Movements",
    description: "All inventory transactions",
    icon: Package,
    category: "Inventory",
  },
  {
    id: "customer-aging",
    name: "Customer Aging",
    description: "Receivables aging analysis",
    icon: Users,
    category: "Customers",
  },
  {
    id: "customer-balances",
    name: "Customer Balances",
    description: "Outstanding balances summary",
    icon: Users,
    category: "Customers",
  },
  {
    id: "profit-loss",
    name: "Profit & Loss",
    description: "Revenue and cost analysis",
    icon: DollarSign,
    category: "Financial",
  },
  {
    id: "daily-cash",
    name: "Daily Cash Report",
    description: "Daily cash flow summary",
    icon: DollarSign,
    category: "Financial",
  },
]

const categories = ["All", "Sales", "Inventory", "Customers", "Financial"]

export default function ReportsPage() {
  return (
    <MainLayout title="Reports" subtitle="Generate and export business reports">
      {/* Quick Filters */}
      <div className="mb-6 rounded-xl border border-border bg-card p-6">
        <div className="flex items-center gap-2 mb-4">
          <Calendar className="h-5 w-5 text-muted-foreground" />
          <h3 className="font-semibold text-card-foreground">Date Range</h3>
        </div>
        <div className="grid gap-4 md:grid-cols-4">
          <div className="space-y-2">
            <Label>From Date</Label>
            <Input type="date" className="bg-secondary" />
          </div>
          <div className="space-y-2">
            <Label>To Date</Label>
            <Input type="date" className="bg-secondary" />
          </div>
          <div className="space-y-2">
            <Label>Store</Label>
            <Select defaultValue="all">
              <SelectTrigger className="bg-secondary">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Stores</SelectItem>
                <SelectItem value="main">Main Warehouse</SelectItem>
                <SelectItem value="branch1">Branch Store 1</SelectItem>
                <SelectItem value="branch2">Branch Store 2</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Quick Select</Label>
            <Select defaultValue="month">
              <SelectTrigger className="bg-secondary">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="today">Today</SelectItem>
                <SelectItem value="week">This Week</SelectItem>
                <SelectItem value="month">This Month</SelectItem>
                <SelectItem value="quarter">This Quarter</SelectItem>
                <SelectItem value="year">This Year</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Report Categories */}
      <div className="mb-6 flex gap-2">
        {categories.map((cat) => (
          <Button key={cat} variant={cat === "All" ? "default" : "outline"} size="sm">
            {cat}
          </Button>
        ))}
      </div>

      {/* Reports Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {reports.map((report) => (
          <div
            key={report.id}
            className="rounded-xl border border-border bg-card p-6 hover:border-primary/50 transition-colors"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <report.icon className="h-6 w-6 text-primary" />
              </div>
              <span className="text-xs text-muted-foreground bg-secondary px-2 py-1 rounded">{report.category}</span>
            </div>
            <h3 className="font-semibold text-card-foreground mb-1">{report.name}</h3>
            <p className="text-sm text-muted-foreground mb-4">{report.description}</p>
            <div className="flex gap-2">
              <Button size="sm" className="flex-1">
                <FileText className="mr-2 h-4 w-4" />
                View
              </Button>
              <Button size="sm" variant="outline">
                <Download className="h-4 w-4" />
              </Button>
            </div>
          </div>
        ))}
      </div>
    </MainLayout>
  )
}

"use client"

import { useState } from "react"
import { MainLayout } from "@/components/layout/main-layout"
import { DataTable } from "@/components/ui/data-table"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowDownUp, Download } from "lucide-react"

const stockLevels = [
  {
    id: "1",
    sku: "WGT-PRO-001",
    name: "Widget Pro",
    store: "Main Warehouse",
    quantity: 45,
    reserved: 5,
    available: 40,
    minStock: 10,
    maxStock: 100,
  },
  {
    id: "2",
    sku: "GDG-PLS-002",
    name: "Gadget Plus",
    store: "Main Warehouse",
    quantity: 3,
    reserved: 0,
    available: 3,
    minStock: 15,
    maxStock: 50,
  },
  {
    id: "3",
    sku: "ACC-X-003",
    name: "Accessory X",
    store: "Branch Store 1",
    quantity: 120,
    reserved: 10,
    available: 110,
    minStock: 20,
    maxStock: 200,
  },
  {
    id: "4",
    sku: "CMP-Y-004",
    name: "Component Y",
    store: "Main Warehouse",
    quantity: 0,
    reserved: 0,
    available: 0,
    minStock: 10,
    maxStock: 80,
  },
  {
    id: "5",
    sku: "PRT-Z-005",
    name: "Part Z",
    store: "Branch Store 2",
    quantity: 67,
    reserved: 12,
    available: 55,
    minStock: 15,
    maxStock: 100,
  },
]

export default function StockLevelsPage() {
  const [selectedStore, setSelectedStore] = useState("all")

  const getStockStatus = (quantity: number, minStock: number) => {
    if (quantity === 0)
      return { label: "Out of Stock", className: "bg-destructive/10 text-destructive border-destructive/20" }
    if (quantity <= minStock) return { label: "Low Stock", className: "bg-warning/10 text-warning border-warning/20" }
    return { label: "In Stock", className: "bg-success/10 text-success border-success/20" }
  }

  const columns = [
    { key: "sku", header: "SKU" },
    { key: "name", header: "Product" },
    { key: "store", header: "Store" },
    {
      key: "quantity",
      header: "Quantity",
      render: (item: (typeof stockLevels)[0]) => <span className="font-semibold">{item.quantity}</span>,
    },
    {
      key: "reserved",
      header: "Reserved",
      render: (item: (typeof stockLevels)[0]) => <span className="text-muted-foreground">{item.reserved}</span>,
    },
    {
      key: "available",
      header: "Available",
      render: (item: (typeof stockLevels)[0]) => (
        <span
          className={item.available <= item.minStock ? "text-destructive font-semibold" : "text-success font-semibold"}
        >
          {item.available}
        </span>
      ),
    },
    {
      key: "level",
      header: "Stock Level",
      render: (item: (typeof stockLevels)[0]) => (
        <div className="w-32">
          <Progress
            value={(item.quantity / item.maxStock) * 100}
            className={`h-2 ${item.quantity <= item.minStock ? "[&>div]:bg-destructive" : "[&>div]:bg-success"}`}
          />
          <span className="text-xs text-muted-foreground">
            {item.quantity}/{item.maxStock}
          </span>
        </div>
      ),
    },
    {
      key: "status",
      header: "Status",
      render: (item: (typeof stockLevels)[0]) => {
        const status = getStockStatus(item.quantity, item.minStock)
        return (
          <Badge variant="outline" className={status.className}>
            {status.label}
          </Badge>
        )
      },
    },
  ]

  return (
    <MainLayout title="Stock Levels" subtitle="Monitor inventory across all stores">
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Select value={selectedStore} onValueChange={setSelectedStore}>
            <SelectTrigger className="w-48 bg-secondary">
              <SelectValue placeholder="Select store" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Stores</SelectItem>
              <SelectItem value="main">Main Warehouse</SelectItem>
              <SelectItem value="branch1">Branch Store 1</SelectItem>
              <SelectItem value="branch2">Branch Store 2</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline">
            <ArrowDownUp className="mr-2 h-4 w-4" />
            Transfer Stock
          </Button>
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
        </div>
      </div>

      <DataTable
        columns={columns}
        data={stockLevels}
        searchPlaceholder="Search by product or SKU..."
        onSearch={(query) => console.log("Search:", query)}
        pagination={{
          page: 1,
          totalPages: 2,
          onPageChange: (page) => console.log("Page:", page),
        }}
      />
    </MainLayout>
  )
}

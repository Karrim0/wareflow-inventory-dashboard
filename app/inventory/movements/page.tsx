"use client"

import { useState } from "react"
import { MainLayout } from "@/components/layout/main-layout"
import { DataTable } from "@/components/ui/data-table"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Plus, ArrowUpCircle, ArrowDownCircle, ArrowLeftRight, RefreshCw, Download } from "lucide-react"

const movements = [
  {
    id: "1",
    date: "2024-01-15 10:30",
    type: "IN",
    product: "Widget Pro",
    sku: "WGT-PRO-001",
    quantity: 50,
    store: "Main Warehouse",
    reference: "PO-2024-001",
    createdBy: "John Doe",
  },
  {
    id: "2",
    date: "2024-01-15 11:45",
    type: "SALE",
    product: "Gadget Plus",
    sku: "GDG-PLS-002",
    quantity: -5,
    store: "Main Warehouse",
    reference: "INV-2024-156",
    createdBy: "Jane Smith",
  },
  {
    id: "3",
    date: "2024-01-14 14:20",
    type: "TRANSFER",
    product: "Accessory X",
    sku: "ACC-X-003",
    quantity: -20,
    store: "Main Warehouse",
    toStore: "Branch Store 1",
    reference: "TRF-2024-012",
    createdBy: "John Doe",
  },
  {
    id: "4",
    date: "2024-01-14 09:15",
    type: "ADJUSTMENT",
    product: "Component Y",
    sku: "CMP-Y-004",
    quantity: -2,
    store: "Main Warehouse",
    reference: "ADJ-2024-005",
    createdBy: "Admin",
  },
  {
    id: "5",
    date: "2024-01-13 16:30",
    type: "RETURN",
    product: "Part Z",
    sku: "PRT-Z-005",
    quantity: 3,
    store: "Branch Store 2",
    reference: "RET-2024-008",
    createdBy: "Jane Smith",
  },
]

const typeConfig = {
  IN: { icon: ArrowDownCircle, color: "text-success", bgColor: "bg-success/10" },
  SALE: { icon: ArrowUpCircle, color: "text-primary", bgColor: "bg-primary/10" },
  TRANSFER: { icon: ArrowLeftRight, color: "text-accent", bgColor: "bg-accent/10" },
  ADJUSTMENT: { icon: RefreshCw, color: "text-warning", bgColor: "bg-warning/10" },
  RETURN: { icon: ArrowDownCircle, color: "text-success", bgColor: "bg-success/10" },
}

export default function StockMovementsPage() {
  const [modalOpen, setModalOpen] = useState(false)
  const [movementType, setMovementType] = useState<string>("IN")

  const columns = [
    {
      key: "date",
      header: "Date & Time",
      render: (item: (typeof movements)[0]) => <span className="text-sm">{item.date}</span>,
    },
    {
      key: "type",
      header: "Type",
      render: (item: (typeof movements)[0]) => {
        const config = typeConfig[item.type as keyof typeof typeConfig]
        const Icon = config.icon
        return (
          <div className={`inline-flex items-center gap-2 rounded-lg px-2 py-1 ${config.bgColor}`}>
            <Icon className={`h-4 w-4 ${config.color}`} />
            <span className={`text-sm font-medium ${config.color}`}>{item.type}</span>
          </div>
        )
      },
    },
    { key: "product", header: "Product" },
    { key: "sku", header: "SKU" },
    {
      key: "quantity",
      header: "Quantity",
      render: (item: (typeof movements)[0]) => (
        <span className={`font-semibold ${item.quantity > 0 ? "text-success" : "text-destructive"}`}>
          {item.quantity > 0 ? "+" : ""}
          {item.quantity}
        </span>
      ),
    },
    { key: "store", header: "Store" },
    { key: "reference", header: "Reference" },
    { key: "createdBy", header: "Created By" },
  ]

  return (
    <MainLayout title="Stock Movements" subtitle="Track all inventory movements">
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Select defaultValue="all">
            <SelectTrigger className="w-40 bg-secondary">
              <SelectValue placeholder="Movement type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="IN">Stock In</SelectItem>
              <SelectItem value="SALE">Sale</SelectItem>
              <SelectItem value="TRANSFER">Transfer</SelectItem>
              <SelectItem value="ADJUSTMENT">Adjustment</SelectItem>
              <SelectItem value="RETURN">Return</SelectItem>
            </SelectContent>
          </Select>
          <Select defaultValue="all">
            <SelectTrigger className="w-40 bg-secondary">
              <SelectValue placeholder="Store" />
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
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
          <Button onClick={() => setModalOpen(true)}>
            <Plus className="mr-2 h-4 w-4" />
            New Movement
          </Button>
        </div>
      </div>

      <DataTable
        columns={columns}
        data={movements}
        searchPlaceholder="Search movements..."
        onSearch={(query) => console.log("Search:", query)}
        pagination={{
          page: 1,
          totalPages: 5,
          onPageChange: (page) => console.log("Page:", page),
        }}
      />

      {/* New Movement Modal */}
      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent className="max-w-lg bg-card border-border">
          <DialogHeader>
            <DialogTitle className="text-card-foreground">New Stock Movement</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Movement Type</Label>
              <Select value={movementType} onValueChange={setMovementType}>
                <SelectTrigger className="bg-secondary">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="IN">Stock In</SelectItem>
                  <SelectItem value="OUT">Stock Out</SelectItem>
                  <SelectItem value="TRANSFER">Transfer</SelectItem>
                  <SelectItem value="ADJUSTMENT">Adjustment</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Product</Label>
              <Select>
                <SelectTrigger className="bg-secondary">
                  <SelectValue placeholder="Select product" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">Widget Pro (WGT-PRO-001)</SelectItem>
                  <SelectItem value="2">Gadget Plus (GDG-PLS-002)</SelectItem>
                  <SelectItem value="3">Accessory X (ACC-X-003)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label>Quantity</Label>
                <Input type="number" className="bg-secondary" placeholder="0" />
              </div>
              <div className="space-y-2">
                <Label>Store</Label>
                <Select>
                  <SelectTrigger className="bg-secondary">
                    <SelectValue placeholder="Select store" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="main">Main Warehouse</SelectItem>
                    <SelectItem value="branch1">Branch Store 1</SelectItem>
                    <SelectItem value="branch2">Branch Store 2</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            {movementType === "TRANSFER" && (
              <div className="space-y-2">
                <Label>To Store</Label>
                <Select>
                  <SelectTrigger className="bg-secondary">
                    <SelectValue placeholder="Select destination store" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="main">Main Warehouse</SelectItem>
                    <SelectItem value="branch1">Branch Store 1</SelectItem>
                    <SelectItem value="branch2">Branch Store 2</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            )}
            <div className="space-y-2">
              <Label>Notes</Label>
              <Textarea className="bg-secondary" placeholder="Add notes..." />
            </div>
            <div className="flex justify-end gap-3 pt-4">
              <Button variant="outline" onClick={() => setModalOpen(false)}>
                Cancel
              </Button>
              <Button onClick={() => setModalOpen(false)}>Save Movement</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </MainLayout>
  )
}

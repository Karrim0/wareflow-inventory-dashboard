"use client"

import { useState } from "react"
import { MainLayout } from "@/components/layout/main-layout"
import { DataTable } from "@/components/ui/data-table"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Checkbox } from "@/components/ui/checkbox"
import { Plus, MoreHorizontal, Eye, Printer, XCircle, Download } from "lucide-react"

const payments = [
  {
    id: "1",
    paymentNumber: "PAY-2024-089",
    customer: "ABC Corporation",
    date: "2024-01-10",
    method: "Bank Transfer",
    reference: "TRF-20240110-001",
    amount: 2500.0,
    allocatedTo: ["INV-2024-001", "INV-2024-002"],
    createdBy: "John Cashier",
  },
  {
    id: "2",
    paymentNumber: "PAY-2024-088",
    customer: "XYZ Limited",
    date: "2024-01-09",
    method: "Cash",
    reference: "CSH-001",
    amount: 1500.0,
    allocatedTo: ["INV-2024-003"],
    createdBy: "Jane Smith",
  },
  {
    id: "3",
    paymentNumber: "PAY-2024-087",
    customer: "DEF Industries",
    date: "2024-01-08",
    method: "Check",
    reference: "CHK-45678",
    amount: 3200.0,
    allocatedTo: ["INV-2024-004", "INV-2024-005"],
    createdBy: "John Cashier",
  },
  {
    id: "4",
    paymentNumber: "PAY-2024-086",
    customer: "GHI Corp",
    date: "2024-01-07",
    method: "Card",
    reference: "TXN-789456",
    amount: 890.0,
    allocatedTo: ["INV-2024-006"],
    createdBy: "Jane Smith",
  },
]

const methodStyles = {
  Cash: "bg-success/10 text-success border-success/20",
  Card: "bg-primary/10 text-primary border-primary/20",
  "Bank Transfer": "bg-accent/10 text-accent border-accent/20",
  Check: "bg-warning/10 text-warning border-warning/20",
}

const unpaidInvoices = [
  { id: "1", number: "INV-2024-010", date: "2024-01-15", due: 1496.25 },
  { id: "2", number: "INV-2024-009", date: "2024-01-12", due: 2070.0 },
  { id: "3", number: "INV-2024-008", date: "2024-01-10", due: 890.0 },
]

export default function PaymentsPage() {
  const [modalOpen, setModalOpen] = useState(false)
  const [selectedInvoices, setSelectedInvoices] = useState<string[]>([])

  const columns = [
    {
      key: "paymentNumber",
      header: "Payment #",
      render: (item: (typeof payments)[0]) => <span className="font-mono font-medium">{item.paymentNumber}</span>,
    },
    { key: "customer", header: "Customer" },
    { key: "date", header: "Date" },
    {
      key: "method",
      header: "Method",
      render: (item: (typeof payments)[0]) => (
        <Badge variant="outline" className={methodStyles[item.method as keyof typeof methodStyles]}>
          {item.method}
        </Badge>
      ),
    },
    {
      key: "reference",
      header: "Reference",
      render: (item: (typeof payments)[0]) => (
        <span className="font-mono text-sm text-muted-foreground">{item.reference}</span>
      ),
    },
    {
      key: "amount",
      header: "Amount",
      render: (item: (typeof payments)[0]) => (
        <span className="font-semibold text-success">${item.amount.toFixed(2)}</span>
      ),
    },
    {
      key: "allocatedTo",
      header: "Allocated To",
      render: (item: (typeof payments)[0]) => (
        <div className="flex flex-wrap gap-1">
          {item.allocatedTo.map((inv) => (
            <Badge key={inv} variant="secondary" className="text-xs">
              {inv}
            </Badge>
          ))}
        </div>
      ),
    },
    { key: "createdBy", header: "Created By" },
    {
      key: "actions",
      header: "",
      render: () => (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem>
              <Eye className="mr-2 h-4 w-4" /> View Details
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Printer className="mr-2 h-4 w-4" /> Print Receipt
            </DropdownMenuItem>
            <DropdownMenuItem className="text-destructive">
              <XCircle className="mr-2 h-4 w-4" /> Void Payment
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ),
      className: "w-[50px]",
    },
  ]

  const toggleInvoice = (id: string) => {
    setSelectedInvoices((prev) => (prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]))
  }

  const totalSelected = unpaidInvoices
    .filter((inv) => selectedInvoices.includes(inv.id))
    .reduce((sum, inv) => sum + inv.due, 0)

  return (
    <MainLayout title="Payments" subtitle="Record and manage payment collections">
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Select defaultValue="all">
            <SelectTrigger className="w-40 bg-secondary">
              <SelectValue placeholder="Payment method" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Methods</SelectItem>
              <SelectItem value="cash">Cash</SelectItem>
              <SelectItem value="card">Card</SelectItem>
              <SelectItem value="bank">Bank Transfer</SelectItem>
              <SelectItem value="check">Check</SelectItem>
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
            New Payment
          </Button>
        </div>
      </div>

      <DataTable
        columns={columns}
        data={payments}
        searchPlaceholder="Search payments..."
        onSearch={(query) => console.log("Search:", query)}
        pagination={{
          page: 1,
          totalPages: 5,
          onPageChange: (page) => console.log("Page:", page),
        }}
      />

      {/* New Payment Modal */}
      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent className="max-w-2xl bg-card border-border">
          <DialogHeader>
            <DialogTitle className="text-card-foreground">Record New Payment</DialogTitle>
          </DialogHeader>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Customer</Label>
                <Select>
                  <SelectTrigger className="bg-secondary">
                    <SelectValue placeholder="Select customer" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="abc">ABC Corporation</SelectItem>
                    <SelectItem value="xyz">XYZ Limited</SelectItem>
                    <SelectItem value="def">DEF Industries</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Amount</Label>
                <Input type="number" className="bg-secondary" placeholder="0.00" />
              </div>
              <div className="space-y-2">
                <Label>Payment Method</Label>
                <Select>
                  <SelectTrigger className="bg-secondary">
                    <SelectValue placeholder="Select method" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="cash">Cash</SelectItem>
                    <SelectItem value="card">Card</SelectItem>
                    <SelectItem value="bank">Bank Transfer</SelectItem>
                    <SelectItem value="check">Check</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Payment Date</Label>
                <Input type="date" className="bg-secondary" />
              </div>
              <div className="space-y-2">
                <Label>Reference Number</Label>
                <Input className="bg-secondary" placeholder="Transaction ID, check number, etc." />
              </div>
              <div className="space-y-2">
                <Label>Notes</Label>
                <Textarea className="bg-secondary" placeholder="Add notes..." />
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label>Allocate to Invoices</Label>
                <div className="flex items-center gap-2">
                  <Checkbox id="auto" />
                  <label htmlFor="auto" className="text-sm text-muted-foreground">
                    Auto-allocate (FIFO)
                  </label>
                </div>
              </div>
              <div className="rounded-lg border border-border bg-secondary/50 divide-y divide-border">
                {unpaidInvoices.map((inv) => (
                  <div
                    key={inv.id}
                    className="flex items-center justify-between p-3 hover:bg-secondary transition-colors cursor-pointer"
                    onClick={() => toggleInvoice(inv.id)}
                  >
                    <div className="flex items-center gap-3">
                      <Checkbox
                        checked={selectedInvoices.includes(inv.id)}
                        onCheckedChange={() => toggleInvoice(inv.id)}
                      />
                      <div>
                        <p className="font-medium">{inv.number}</p>
                        <p className="text-xs text-muted-foreground">{inv.date}</p>
                      </div>
                    </div>
                    <span className="font-semibold text-destructive">${inv.due.toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <div className="rounded-lg bg-secondary p-4">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Selected Total:</span>
                  <span className="font-semibold">${totalSelected.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
          <div className="flex justify-end gap-3 pt-4">
            <Button variant="outline" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => setModalOpen(false)}>Record Payment</Button>
          </div>
        </DialogContent>
      </Dialog>
    </MainLayout>
  )
}

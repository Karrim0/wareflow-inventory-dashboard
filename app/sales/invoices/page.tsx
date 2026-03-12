"use client"

import { useState } from "react"
import { MainLayout } from "@/components/layout/main-layout"
import { DataTable } from "@/components/ui/data-table"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Plus, MoreHorizontal, Eye, FileText, Printer, XCircle, Download } from "lucide-react"
import Link from "next/link"
import { cn } from "@/lib/utils"

const invoices = [
  {
    id: "1",
    invoiceNumber: "INV-2024-001",
    customer: "ABC Corporation",
    date: "2024-01-15",
    dueDate: "2024-02-14",
    paymentType: "credit",
    subtotal: 1500.0,
    discount: 75.0,
    tax: 71.25,
    total: 1496.25,
    paid: 1496.25,
    due: 0,
    status: "paid",
  },
  {
    id: "2",
    invoiceNumber: "INV-2024-002",
    customer: "XYZ Limited",
    date: "2024-01-14",
    dueDate: "2024-02-13",
    paymentType: "credit",
    subtotal: 3400.0,
    discount: 0,
    tax: 170.0,
    total: 3570.0,
    paid: 0,
    due: 3570.0,
    status: "pending",
  },
  {
    id: "3",
    invoiceNumber: "INV-2024-003",
    customer: "DEF Industries",
    date: "2024-01-13",
    dueDate: "2024-02-12",
    paymentType: "credit",
    subtotal: 890.0,
    discount: 44.5,
    tax: 42.28,
    total: 887.78,
    paid: 500.0,
    due: 387.78,
    status: "partial",
  },
  {
    id: "4",
    invoiceNumber: "INV-2024-004",
    customer: "Walk-in Customer",
    date: "2024-01-12",
    dueDate: "-",
    paymentType: "cash",
    subtotal: 2100.0,
    discount: 0,
    tax: 105.0,
    total: 2205.0,
    paid: 2205.0,
    due: 0,
    status: "paid",
  },
  {
    id: "5",
    invoiceNumber: "INV-2024-005",
    customer: "JKL Ltd",
    date: "2024-01-11",
    dueDate: "2023-12-11",
    paymentType: "credit",
    subtotal: 4500.0,
    discount: 225.0,
    tax: 213.75,
    total: 4488.75,
    paid: 0,
    due: 4488.75,
    status: "overdue",
  },
]

const statusStyles = {
  draft: "bg-muted/50 text-muted-foreground border-muted",
  confirmed: "bg-primary/10 text-primary border-primary/20",
  paid: "bg-success/10 text-success border-success/20",
  partial: "bg-warning/10 text-warning border-warning/20",
  pending: "bg-primary/10 text-primary border-primary/20",
  overdue: "bg-destructive/10 text-destructive border-destructive/20",
  cancelled: "bg-muted/50 text-muted-foreground border-muted",
}

export default function InvoicesPage() {
  const [statusFilter, setStatusFilter] = useState("all")
  const [paymentFilter, setPaymentFilter] = useState("all")

  const columns = [
    {
      key: "invoiceNumber",
      header: "Invoice #",
      render: (item: (typeof invoices)[0]) => (
        <Link href={`/sales/invoices/${item.id}`} className="font-medium text-primary hover:underline">
          {item.invoiceNumber}
        </Link>
      ),
    },
    { key: "customer", header: "Customer" },
    { key: "date", header: "Date" },
    {
      key: "paymentType",
      header: "Type",
      render: (item: (typeof invoices)[0]) => (
        <Badge variant="outline" className="capitalize">
          {item.paymentType}
        </Badge>
      ),
    },
    {
      key: "total",
      header: "Total",
      render: (item: (typeof invoices)[0]) => <span className="font-semibold">${item.total.toFixed(2)}</span>,
    },
    {
      key: "paid",
      header: "Paid",
      render: (item: (typeof invoices)[0]) => <span className="text-success">${item.paid.toFixed(2)}</span>,
    },
    {
      key: "due",
      header: "Due",
      render: (item: (typeof invoices)[0]) => (
        <span className={item.due > 0 ? "text-destructive font-semibold" : ""}>${item.due.toFixed(2)}</span>
      ),
    },
    {
      key: "status",
      header: "Status",
      render: (item: (typeof invoices)[0]) => (
        <Badge variant="outline" className={cn("capitalize", statusStyles[item.status as keyof typeof statusStyles])}>
          {item.status}
        </Badge>
      ),
    },
    {
      key: "actions",
      header: "",
      render: (item: (typeof invoices)[0]) => (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem>
              <Eye className="mr-2 h-4 w-4" /> View
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Printer className="mr-2 h-4 w-4" /> Print
            </DropdownMenuItem>
            <DropdownMenuItem>
              <FileText className="mr-2 h-4 w-4" /> Download PDF
            </DropdownMenuItem>
            {item.status !== "paid" && item.status !== "cancelled" && (
              <DropdownMenuItem className="text-destructive">
                <XCircle className="mr-2 h-4 w-4" /> Cancel
              </DropdownMenuItem>
            )}
          </DropdownMenuContent>
        </DropdownMenu>
      ),
      className: "w-[50px]",
    },
  ]

  return (
    <MainLayout title="Invoices" subtitle="Manage sales invoices">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-36 bg-secondary">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="draft">Draft</SelectItem>
              <SelectItem value="confirmed">Confirmed</SelectItem>
              <SelectItem value="paid">Paid</SelectItem>
              <SelectItem value="partial">Partial</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="overdue">Overdue</SelectItem>
            </SelectContent>
          </Select>
          <Select value={paymentFilter} onValueChange={setPaymentFilter}>
            <SelectTrigger className="w-36 bg-secondary">
              <SelectValue placeholder="Payment Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="cash">Cash</SelectItem>
              <SelectItem value="credit">Credit</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
          <Link href="/sales/invoices/new">
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              New Invoice
            </Button>
          </Link>
        </div>
      </div>

      <DataTable
        columns={columns}
        data={invoices}
        searchPlaceholder="Search invoices..."
        onSearch={(query) => console.log("Search:", query)}
        pagination={{
          page: 1,
          totalPages: 5,
          onPageChange: (page) => console.log("Page:", page),
        }}
      />
    </MainLayout>
  )
}

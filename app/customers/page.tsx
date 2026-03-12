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
import { Plus, MoreHorizontal, Eye, Edit, FileText, CreditCard, Trash2, Download } from "lucide-react"
import Link from "next/link"
import { cn } from "@/lib/utils"

const customers = [
  {
    id: "1",
    code: "CUST-001",
    name: "ABC Corporation",
    email: "accounts@abc-corp.com",
    phone: "+1-555-0123",
    category: "Premium",
    creditLimit: 25000,
    currentBalance: 12450,
    status: "active",
  },
  {
    id: "2",
    code: "CUST-002",
    name: "XYZ Limited",
    email: "finance@xyz-ltd.com",
    phone: "+1-555-0456",
    category: "Standard",
    creditLimit: 15000,
    currentBalance: 6500,
    status: "active",
  },
  {
    id: "3",
    code: "CUST-003",
    name: "DEF Industries",
    email: "ap@def-ind.com",
    phone: "+1-555-0789",
    category: "Standard",
    creditLimit: 10000,
    currentBalance: 0,
    status: "active",
  },
  {
    id: "4",
    code: "CUST-004",
    name: "GHI Corp",
    email: "billing@ghi-corp.com",
    phone: "+1-555-0321",
    category: "Basic",
    creditLimit: 5000,
    currentBalance: 4800,
    status: "warning",
  },
  {
    id: "5",
    code: "CUST-005",
    name: "JKL Ltd",
    email: "accounts@jkl-ltd.com",
    phone: "+1-555-0654",
    category: "Premium",
    creditLimit: 30000,
    currentBalance: 28500,
    status: "blocked",
  },
]

const statusStyles = {
  active: "bg-success/10 text-success border-success/20",
  warning: "bg-warning/10 text-warning border-warning/20",
  blocked: "bg-destructive/10 text-destructive border-destructive/20",
}

export default function CustomersPage() {
  const [modalOpen, setModalOpen] = useState(false)

  const columns = [
    {
      key: "code",
      header: "Code",
      render: (item: (typeof customers)[0]) => <span className="font-mono text-sm">{item.code}</span>,
    },
    {
      key: "name",
      header: "Customer Name",
      render: (item: (typeof customers)[0]) => (
        <Link href={`/customers/${item.id}`} className="font-medium text-primary hover:underline">
          {item.name}
        </Link>
      ),
    },
    { key: "email", header: "Email" },
    { key: "phone", header: "Phone" },
    {
      key: "category",
      header: "Category",
      render: (item: (typeof customers)[0]) => <Badge variant="outline">{item.category}</Badge>,
    },
    {
      key: "creditLimit",
      header: "Credit Limit",
      render: (item: (typeof customers)[0]) => <span>${item.creditLimit.toLocaleString()}</span>,
    },
    {
      key: "currentBalance",
      header: "Balance",
      render: (item: (typeof customers)[0]) => {
        const utilization = (item.currentBalance / item.creditLimit) * 100
        return (
          <span
            className={cn(
              "font-semibold",
              utilization > 90 ? "text-destructive" : utilization > 70 ? "text-warning" : "text-foreground",
            )}
          >
            ${item.currentBalance.toLocaleString()}
          </span>
        )
      },
    },
    {
      key: "status",
      header: "Status",
      render: (item: (typeof customers)[0]) => (
        <Badge variant="outline" className={cn("capitalize", statusStyles[item.status as keyof typeof statusStyles])}>
          {item.status}
        </Badge>
      ),
    },
    {
      key: "actions",
      header: "",
      render: (item: (typeof customers)[0]) => (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem asChild>
              <Link href={`/customers/${item.id}`}>
                <Eye className="mr-2 h-4 w-4" /> View Details
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Edit className="mr-2 h-4 w-4" /> Edit
            </DropdownMenuItem>
            <DropdownMenuItem>
              <FileText className="mr-2 h-4 w-4" /> Statement
            </DropdownMenuItem>
            <DropdownMenuItem>
              <CreditCard className="mr-2 h-4 w-4" /> Record Payment
            </DropdownMenuItem>
            <DropdownMenuItem className="text-destructive">
              <Trash2 className="mr-2 h-4 w-4" /> Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ),
      className: "w-[50px]",
    },
  ]

  return (
    <MainLayout title="Customers" subtitle="Manage customer accounts and balances">
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Badge variant="secondary">{customers.length} customers</Badge>
          <Badge variant="outline" className="bg-warning/10 text-warning border-warning/20">
            ${customers.reduce((sum, c) => sum + c.currentBalance, 0).toLocaleString()} receivables
          </Badge>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
          <Button onClick={() => setModalOpen(true)}>
            <Plus className="mr-2 h-4 w-4" />
            Add Customer
          </Button>
        </div>
      </div>

      <DataTable
        columns={columns}
        data={customers}
        searchPlaceholder="Search customers..."
        onSearch={(query) => console.log("Search:", query)}
        pagination={{
          page: 1,
          totalPages: 3,
          onPageChange: (page) => console.log("Page:", page),
        }}
      />

      {/* Add Customer Modal */}
      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent className="max-w-2xl bg-card border-border">
          <DialogHeader>
            <DialogTitle className="text-card-foreground">Add New Customer</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label>Customer Name</Label>
              <Input className="bg-secondary" placeholder="Company or individual name" />
            </div>
            <div className="space-y-2">
              <Label>Email</Label>
              <Input type="email" className="bg-secondary" placeholder="email@company.com" />
            </div>
            <div className="space-y-2">
              <Label>Phone</Label>
              <Input className="bg-secondary" placeholder="+1-555-0000" />
            </div>
            <div className="space-y-2">
              <Label>Secondary Phone</Label>
              <Input className="bg-secondary" placeholder="+1-555-0000" />
            </div>
            <div className="space-y-2">
              <Label>Category</Label>
              <Select>
                <SelectTrigger className="bg-secondary">
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="basic">Basic</SelectItem>
                  <SelectItem value="standard">Standard</SelectItem>
                  <SelectItem value="premium">Premium</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Credit Limit</Label>
              <Input type="number" className="bg-secondary" placeholder="0.00" />
            </div>
            <div className="space-y-2">
              <Label>Payment Terms (Days)</Label>
              <Input type="number" className="bg-secondary" placeholder="30" />
            </div>
            <div className="space-y-2">
              <Label>Tax ID / VAT Number</Label>
              <Input className="bg-secondary" placeholder="Tax identification number" />
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label>Address</Label>
              <Textarea className="bg-secondary" placeholder="Full address..." />
            </div>
          </div>
          <div className="flex justify-end gap-3 pt-4">
            <Button variant="outline" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => setModalOpen(false)}>Add Customer</Button>
          </div>
        </DialogContent>
      </Dialog>
    </MainLayout>
  )
}

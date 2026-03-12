"use client"

import { useState } from "react"
import { MainLayout } from "@/components/layout/main-layout"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft, Edit, FileText, CreditCard, Mail, Phone, MapPin, Building } from "lucide-react"
import Link from "next/link"
import { cn } from "@/lib/utils"

const customer = {
  id: "1",
  code: "CUST-001",
  name: "ABC Corporation",
  email: "accounts@abc-corp.com",
  phone: "+1-555-0123",
  secondaryPhone: "+1-555-0124",
  address: "123 Business Ave, Suite 500, New York, NY 10001",
  taxId: "12-3456789",
  category: "Premium",
  creditLimit: 25000,
  currentBalance: 12450,
  paymentTerms: 30,
  status: "active",
  createdAt: "2023-06-15",
}

const transactions = [
  {
    id: "1",
    date: "2024-01-15",
    type: "Invoice",
    reference: "INV-2024-001",
    debit: 1496.25,
    credit: 0,
    balance: 12450,
  },
  {
    id: "2",
    date: "2024-01-10",
    type: "Payment",
    reference: "PAY-2024-089",
    debit: 0,
    credit: 2500,
    balance: 10953.75,
  },
  {
    id: "3",
    date: "2024-01-05",
    type: "Invoice",
    reference: "INV-2024-002",
    debit: 3570,
    credit: 0,
    balance: 13453.75,
  },
  { id: "4", date: "2024-01-02", type: "Payment", reference: "PAY-2024-078", debit: 0, credit: 1800, balance: 9883.75 },
  {
    id: "5",
    date: "2023-12-28",
    type: "Invoice",
    reference: "INV-2023-892",
    debit: 2100,
    credit: 0,
    balance: 11683.75,
  },
]

const invoices = [
  {
    id: "1",
    number: "INV-2024-001",
    date: "2024-01-15",
    dueDate: "2024-02-14",
    total: 1496.25,
    paid: 0,
    due: 1496.25,
    status: "pending",
  },
  {
    id: "2",
    number: "INV-2024-002",
    date: "2024-01-05",
    dueDate: "2024-02-04",
    total: 3570,
    paid: 1500,
    due: 2070,
    status: "partial",
  },
  {
    id: "3",
    number: "INV-2023-892",
    date: "2023-12-28",
    dueDate: "2024-01-27",
    total: 2100,
    paid: 2100,
    due: 0,
    status: "paid",
  },
  {
    id: "4",
    number: "INV-2023-856",
    date: "2023-12-15",
    dueDate: "2024-01-14",
    total: 4500,
    paid: 4500,
    due: 0,
    status: "paid",
  },
]

const payments = [
  { id: "1", number: "PAY-2024-089", date: "2024-01-10", method: "Bank Transfer", amount: 2500 },
  { id: "2", number: "PAY-2024-078", date: "2024-01-02", method: "Cash", amount: 1800 },
  { id: "3", number: "PAY-2023-245", date: "2023-12-20", method: "Check", amount: 3000 },
]

const aging = {
  current: 1496.25,
  days30: 2070,
  days60: 0,
  days90: 0,
  over90: 0,
}

const statusStyles = {
  pending: "bg-primary/10 text-primary border-primary/20",
  partial: "bg-warning/10 text-warning border-warning/20",
  paid: "bg-success/10 text-success border-success/20",
  overdue: "bg-destructive/10 text-destructive border-destructive/20",
}

export default function CustomerDetailPage() {
  const [paymentModalOpen, setPaymentModalOpen] = useState(false)
  const creditUtilization = (customer.currentBalance / customer.creditLimit) * 100

  return (
    <MainLayout title={customer.name} subtitle="Customer Details">
      <div className="mb-6 flex items-center justify-between">
        <Link href="/customers">
          <Button variant="ghost" size="sm">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Customers
          </Button>
        </Link>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm">
            <Edit className="mr-2 h-4 w-4" />
            Edit
          </Button>
          <Button variant="outline" size="sm">
            <FileText className="mr-2 h-4 w-4" />
            Statement
          </Button>
          <Button size="sm" onClick={() => setPaymentModalOpen(true)}>
            <CreditCard className="mr-2 h-4 w-4" />
            Record Payment
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Customer Info */}
        <div className="space-y-6">
          {/* Profile Card */}
          <div className="rounded-xl border border-border bg-card p-6">
            <div className="flex items-start gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <Building className="h-8 w-8 text-primary" />
              </div>
              <div className="flex-1">
                <h2 className="text-xl font-bold text-card-foreground">{customer.name}</h2>
                <p className="text-sm text-muted-foreground font-mono">{customer.code}</p>
                <Badge variant="outline" className="mt-2">
                  {customer.category}
                </Badge>
              </div>
            </div>

            <div className="mt-6 space-y-3">
              <div className="flex items-center gap-3 text-sm">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <span>{customer.email}</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Phone className="h-4 w-4 text-muted-foreground" />
                <span>{customer.phone}</span>
              </div>
              <div className="flex items-start gap-3 text-sm">
                <MapPin className="h-4 w-4 text-muted-foreground mt-0.5" />
                <span>{customer.address}</span>
              </div>
            </div>
          </div>

          {/* Credit Info */}
          <div className="rounded-xl border border-border bg-card p-6">
            <h3 className="font-semibold text-card-foreground mb-4">Credit Information</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-muted-foreground">Credit Utilization</span>
                  <span
                    className={cn(
                      "font-medium",
                      creditUtilization > 90
                        ? "text-destructive"
                        : creditUtilization > 70
                          ? "text-warning"
                          : "text-success",
                    )}
                  >
                    {creditUtilization.toFixed(0)}%
                  </span>
                </div>
                <Progress
                  value={creditUtilization}
                  className={cn(
                    "h-2",
                    creditUtilization > 90
                      ? "[&>div]:bg-destructive"
                      : creditUtilization > 70
                        ? "[&>div]:bg-warning"
                        : "[&>div]:bg-success",
                  )}
                />
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground">Credit Limit</p>
                  <p className="text-lg font-semibold">${customer.creditLimit.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Available</p>
                  <p className="text-lg font-semibold text-success">
                    ${(customer.creditLimit - customer.currentBalance).toLocaleString()}
                  </p>
                </div>
                <div>
                  <p className="text-muted-foreground">Current Balance</p>
                  <p className="text-lg font-semibold text-destructive">${customer.currentBalance.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Payment Terms</p>
                  <p className="text-lg font-semibold">{customer.paymentTerms} days</p>
                </div>
              </div>
            </div>
          </div>

          {/* Aging Summary */}
          <div className="rounded-xl border border-border bg-card p-6">
            <h3 className="font-semibold text-card-foreground mb-4">Aging Summary</h3>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Current</span>
                <span className="font-medium">${aging.current.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">1-30 Days</span>
                <span className="font-medium text-warning">${aging.days30.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">31-60 Days</span>
                <span className="font-medium">${aging.days60.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">61-90 Days</span>
                <span className="font-medium">${aging.days90.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Over 90 Days</span>
                <span className="font-medium text-destructive">${aging.over90.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Transactions */}
        <div className="lg:col-span-2">
          <Tabs defaultValue="transactions" className="space-y-4">
            <TabsList className="bg-secondary">
              <TabsTrigger value="transactions">Transactions</TabsTrigger>
              <TabsTrigger value="invoices">Invoices</TabsTrigger>
              <TabsTrigger value="payments">Payments</TabsTrigger>
            </TabsList>

            <TabsContent value="transactions">
              <div className="rounded-xl border border-border bg-card">
                <Table>
                  <TableHeader>
                    <TableRow className="border-border hover:bg-transparent">
                      <TableHead>Date</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Reference</TableHead>
                      <TableHead className="text-right">Debit</TableHead>
                      <TableHead className="text-right">Credit</TableHead>
                      <TableHead className="text-right">Balance</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {transactions.map((tx) => (
                      <TableRow key={tx.id} className="border-border">
                        <TableCell>{tx.date}</TableCell>
                        <TableCell>
                          <Badge variant="outline">{tx.type}</Badge>
                        </TableCell>
                        <TableCell className="font-mono text-sm">{tx.reference}</TableCell>
                        <TableCell className="text-right">
                          {tx.debit > 0 && <span className="text-destructive">${tx.debit.toFixed(2)}</span>}
                        </TableCell>
                        <TableCell className="text-right">
                          {tx.credit > 0 && <span className="text-success">${tx.credit.toFixed(2)}</span>}
                        </TableCell>
                        <TableCell className="text-right font-semibold">${tx.balance.toFixed(2)}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </TabsContent>

            <TabsContent value="invoices">
              <div className="rounded-xl border border-border bg-card">
                <Table>
                  <TableHeader>
                    <TableRow className="border-border hover:bg-transparent">
                      <TableHead>Invoice #</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Due Date</TableHead>
                      <TableHead className="text-right">Total</TableHead>
                      <TableHead className="text-right">Paid</TableHead>
                      <TableHead className="text-right">Due</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {invoices.map((inv) => (
                      <TableRow key={inv.id} className="border-border">
                        <TableCell>
                          <Link href={`/sales/invoices/${inv.id}`} className="font-medium text-primary hover:underline">
                            {inv.number}
                          </Link>
                        </TableCell>
                        <TableCell>{inv.date}</TableCell>
                        <TableCell>{inv.dueDate}</TableCell>
                        <TableCell className="text-right">${inv.total.toFixed(2)}</TableCell>
                        <TableCell className="text-right text-success">${inv.paid.toFixed(2)}</TableCell>
                        <TableCell className="text-right">
                          <span className={inv.due > 0 ? "text-destructive font-semibold" : ""}>
                            ${inv.due.toFixed(2)}
                          </span>
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant="outline"
                            className={cn("capitalize", statusStyles[inv.status as keyof typeof statusStyles])}
                          >
                            {inv.status}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </TabsContent>

            <TabsContent value="payments">
              <div className="rounded-xl border border-border bg-card">
                <Table>
                  <TableHeader>
                    <TableRow className="border-border hover:bg-transparent">
                      <TableHead>Payment #</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Method</TableHead>
                      <TableHead className="text-right">Amount</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {payments.map((pay) => (
                      <TableRow key={pay.id} className="border-border">
                        <TableCell className="font-mono">{pay.number}</TableCell>
                        <TableCell>{pay.date}</TableCell>
                        <TableCell>
                          <Badge variant="outline">{pay.method}</Badge>
                        </TableCell>
                        <TableCell className="text-right font-semibold text-success">
                          ${pay.amount.toFixed(2)}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      {/* Payment Modal */}
      <Dialog open={paymentModalOpen} onOpenChange={setPaymentModalOpen}>
        <DialogContent className="max-w-md bg-card border-border">
          <DialogHeader>
            <DialogTitle className="text-card-foreground">Record Payment</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="rounded-lg bg-secondary p-4">
              <p className="text-sm text-muted-foreground">Customer Balance</p>
              <p className="text-2xl font-bold text-destructive">${customer.currentBalance.toLocaleString()}</p>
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
              <Label>Reference Number</Label>
              <Input className="bg-secondary" placeholder="Transaction ID or check number" />
            </div>
            <div className="space-y-2">
              <Label>Payment Date</Label>
              <Input type="date" className="bg-secondary" />
            </div>
            <div className="flex justify-end gap-3 pt-4">
              <Button variant="outline" onClick={() => setPaymentModalOpen(false)}>
                Cancel
              </Button>
              <Button onClick={() => setPaymentModalOpen(false)}>Record Payment</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </MainLayout>
  )
}

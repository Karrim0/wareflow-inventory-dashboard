"use client"

import { MainLayout } from "@/components/layout/main-layout"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { ArrowLeft, Printer, FileText, CreditCard, Mail, Copy } from "lucide-react"
import Link from "next/link"

const invoice = {
  id: "1",
  invoiceNumber: "INV-2024-001",
  status: "partial",
  paymentType: "credit",
  customer: {
    name: "ABC Corporation",
    code: "CUST-001",
    email: "accounts@abc-corp.com",
    phone: "+1-555-0123",
    address: "123 Business Ave, New York, NY 10001",
  },
  store: "Main Warehouse",
  invoiceDate: "2024-01-15",
  dueDate: "2024-02-14",
  items: [
    {
      id: "1",
      name: "Widget Pro",
      sku: "WGT-PRO-001",
      quantity: 5,
      unitPrice: 150.0,
      discount: 0,
      tax: 37.5,
      total: 787.5,
    },
    {
      id: "2",
      name: "Accessory X",
      sku: "ACC-X-003",
      quantity: 10,
      unitPrice: 45.0,
      discount: 22.5,
      tax: 21.38,
      total: 448.88,
    },
    { id: "3", name: "Part Z", sku: "PRT-Z-005", quantity: 3, unitPrice: 60.0, discount: 0, tax: 9.0, total: 189.0 },
  ],
  subtotal: 1080.0,
  discount: 22.5,
  tax: 67.88,
  total: 1425.38,
  paid: 800.0,
  due: 625.38,
  payments: [
    { id: "1", date: "2024-01-20", method: "Bank Transfer", reference: "TRF-001", amount: 500.0 },
    { id: "2", date: "2024-01-25", method: "Cash", reference: "CSH-001", amount: 300.0 },
  ],
  notes: "Delivery requested by Friday",
  createdBy: "John Cashier",
  createdAt: "2024-01-15 10:30 AM",
}

const statusStyles = {
  draft: "bg-muted/50 text-muted-foreground",
  confirmed: "bg-primary/10 text-primary",
  paid: "bg-success/10 text-success",
  partial: "bg-warning/10 text-warning",
  overdue: "bg-destructive/10 text-destructive",
  cancelled: "bg-muted/50 text-muted-foreground",
}

export default function InvoiceDetailPage() {
  return (
    <MainLayout title={invoice.invoiceNumber} subtitle="Invoice Details">
      <div className="mb-6 flex items-center justify-between">
        <Link href="/sales/invoices">
          <Button variant="ghost" size="sm">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Invoices
          </Button>
        </Link>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm">
            <Copy className="mr-2 h-4 w-4" />
            Duplicate
          </Button>
          <Button variant="outline" size="sm">
            <Mail className="mr-2 h-4 w-4" />
            Email
          </Button>
          <Button variant="outline" size="sm">
            <Printer className="mr-2 h-4 w-4" />
            Print
          </Button>
          <Button variant="outline" size="sm">
            <FileText className="mr-2 h-4 w-4" />
            PDF
          </Button>
          {invoice.due > 0 && (
            <Button size="sm">
              <CreditCard className="mr-2 h-4 w-4" />
              Record Payment
            </Button>
          )}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          {/* Invoice Header */}
          <div className="rounded-xl border border-border bg-card p-6">
            <div className="flex items-start justify-between mb-6">
              <div>
                <div className="flex items-center gap-3">
                  <h2 className="text-2xl font-bold text-card-foreground">{invoice.invoiceNumber}</h2>
                  <Badge variant="outline" className={statusStyles[invoice.status as keyof typeof statusStyles]}>
                    {invoice.status}
                  </Badge>
                  <Badge variant="outline" className="capitalize">
                    {invoice.paymentType}
                  </Badge>
                </div>
                <p className="text-muted-foreground mt-1">
                  Created on {invoice.createdAt} by {invoice.createdBy}
                </p>
              </div>
              <div className="text-right">
                <p className="text-3xl font-bold text-primary">${invoice.total.toFixed(2)}</p>
                {invoice.due > 0 && <p className="text-destructive font-semibold">Due: ${invoice.due.toFixed(2)}</p>}
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <h4 className="text-sm font-medium text-muted-foreground mb-2">Bill To</h4>
                <p className="font-semibold text-card-foreground">{invoice.customer.name}</p>
                <p className="text-sm text-muted-foreground">{invoice.customer.code}</p>
                <p className="text-sm text-muted-foreground">{invoice.customer.email}</p>
                <p className="text-sm text-muted-foreground">{invoice.customer.phone}</p>
                <p className="text-sm text-muted-foreground">{invoice.customer.address}</p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <h4 className="text-sm font-medium text-muted-foreground">Invoice Date</h4>
                  <p className="font-medium">{invoice.invoiceDate}</p>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-muted-foreground">Due Date</h4>
                  <p className="font-medium">{invoice.dueDate}</p>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-muted-foreground">Store</h4>
                  <p className="font-medium">{invoice.store}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Line Items */}
          <div className="rounded-xl border border-border bg-card">
            <div className="border-b border-border p-4">
              <h3 className="font-semibold text-card-foreground">Line Items</h3>
            </div>
            <Table>
              <TableHeader>
                <TableRow className="border-border hover:bg-transparent">
                  <TableHead>Product</TableHead>
                  <TableHead>SKU</TableHead>
                  <TableHead className="text-right">Qty</TableHead>
                  <TableHead className="text-right">Unit Price</TableHead>
                  <TableHead className="text-right">Discount</TableHead>
                  <TableHead className="text-right">Tax</TableHead>
                  <TableHead className="text-right">Total</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {invoice.items.map((item) => (
                  <TableRow key={item.id} className="border-border">
                    <TableCell className="font-medium">{item.name}</TableCell>
                    <TableCell className="text-muted-foreground">{item.sku}</TableCell>
                    <TableCell className="text-right">{item.quantity}</TableCell>
                    <TableCell className="text-right">${item.unitPrice.toFixed(2)}</TableCell>
                    <TableCell className="text-right text-success">
                      {item.discount > 0 ? `-$${item.discount.toFixed(2)}` : "-"}
                    </TableCell>
                    <TableCell className="text-right">${item.tax.toFixed(2)}</TableCell>
                    <TableCell className="text-right font-semibold">${item.total.toFixed(2)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            <div className="border-t border-border p-4">
              <div className="flex justify-end">
                <div className="w-64 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal:</span>
                    <span>${invoice.subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm text-success">
                    <span>Discount:</span>
                    <span>-${invoice.discount.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Tax:</span>
                    <span>${invoice.tax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between font-bold text-lg border-t border-border pt-2">
                    <span>Total:</span>
                    <span>${invoice.total.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Notes */}
          {invoice.notes && (
            <div className="rounded-xl border border-border bg-card p-6">
              <h3 className="font-semibold text-card-foreground mb-2">Notes</h3>
              <p className="text-muted-foreground">{invoice.notes}</p>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Payment Summary */}
          <div className="rounded-xl border border-border bg-card p-6">
            <h3 className="font-semibold text-card-foreground mb-4">Payment Summary</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Invoice Total:</span>
                <span className="font-semibold">${invoice.total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-success">
                <span>Amount Paid:</span>
                <span className="font-semibold">${invoice.paid.toFixed(2)}</span>
              </div>
              <div className="flex justify-between border-t border-border pt-3">
                <span className="font-semibold">Balance Due:</span>
                <span className={`font-bold text-lg ${invoice.due > 0 ? "text-destructive" : "text-success"}`}>
                  ${invoice.due.toFixed(2)}
                </span>
              </div>
            </div>
          </div>

          {/* Payment History */}
          <div className="rounded-xl border border-border bg-card">
            <div className="border-b border-border p-4">
              <h3 className="font-semibold text-card-foreground">Payment History</h3>
            </div>
            <div className="divide-y divide-border">
              {invoice.payments.map((payment) => (
                <div key={payment.id} className="p-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-medium text-card-foreground">{payment.method}</p>
                      <p className="text-sm text-muted-foreground">{payment.reference}</p>
                      <p className="text-xs text-muted-foreground">{payment.date}</p>
                    </div>
                    <span className="font-semibold text-success">${payment.amount.toFixed(2)}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  )
}

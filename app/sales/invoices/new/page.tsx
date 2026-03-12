"use client"

import { useState } from "react"
import { MainLayout } from "@/components/layout/main-layout"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Plus, Trash2, Save, Send, ArrowLeft } from "lucide-react"
import Link from "next/link"

interface InvoiceItem {
  id: string
  productId: string
  name: string
  quantity: number
  unitPrice: number
  discount: number
  taxRate: number
  total: number
}

const products = [
  { id: "1", name: "Widget Pro", price: 150.0 },
  { id: "2", name: "Gadget Plus", price: 280.0 },
  { id: "3", name: "Accessory X", price: 45.0 },
  { id: "4", name: "Component Y", price: 85.0 },
]

export default function NewInvoicePage() {
  const [paymentType, setPaymentType] = useState("cash")
  const [items, setItems] = useState<InvoiceItem[]>([])
  const [discount, setDiscount] = useState(0)

  const addItem = () => {
    setItems([
      ...items,
      {
        id: Date.now().toString(),
        productId: "",
        name: "",
        quantity: 1,
        unitPrice: 0,
        discount: 0,
        taxRate: 5,
        total: 0,
      },
    ])
  }

  const updateItem = (id: string, field: keyof InvoiceItem, value: number | string) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const updated = { ...item, [field]: value }
          if (field === "productId") {
            const product = products.find((p) => p.id === value)
            if (product) {
              updated.name = product.name
              updated.unitPrice = product.price
            }
          }
          updated.total =
            updated.quantity * updated.unitPrice * (1 - updated.discount / 100) * (1 + updated.taxRate / 100)
          return updated
        }
        return item
      }),
    )
  }

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id))
  }

  const subtotal = items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0)
  const itemDiscounts = items.reduce((sum, item) => sum + item.quantity * item.unitPrice * (item.discount / 100), 0)
  const discountAmount = (subtotal - itemDiscounts) * (discount / 100)
  const taxAmount = items.reduce(
    (sum, item) => sum + item.quantity * item.unitPrice * (1 - item.discount / 100) * (item.taxRate / 100),
    0,
  )
  const total = subtotal - itemDiscounts - discountAmount + taxAmount

  return (
    <MainLayout title="New Invoice" subtitle="Create a new sales invoice">
      <div className="mb-6">
        <Link href="/sales/invoices">
          <Button variant="ghost" size="sm">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Invoices
          </Button>
        </Link>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          {/* Invoice Details */}
          <div className="rounded-xl border border-border bg-card p-6">
            <h3 className="text-lg font-semibold text-card-foreground mb-4">Invoice Details</h3>
            <div className="grid gap-4 md:grid-cols-3">
              <div className="space-y-2">
                <Label>Invoice Number</Label>
                <Input value="INV-2024-006" disabled className="bg-muted" />
              </div>
              <div className="space-y-2">
                <Label>Invoice Date</Label>
                <Input type="date" defaultValue="2024-01-16" className="bg-secondary" />
              </div>
              <div className="space-y-2">
                <Label>Payment Type</Label>
                <Select value={paymentType} onValueChange={setPaymentType}>
                  <SelectTrigger className="bg-secondary">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="cash">Cash</SelectItem>
                    <SelectItem value="credit">Credit</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Customer</Label>
                <Select>
                  <SelectTrigger className="bg-secondary">
                    <SelectValue placeholder="Select customer" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="walkin">Walk-in Customer</SelectItem>
                    <SelectItem value="abc">ABC Corporation</SelectItem>
                    <SelectItem value="xyz">XYZ Limited</SelectItem>
                    <SelectItem value="def">DEF Industries</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Store</Label>
                <Select defaultValue="main">
                  <SelectTrigger className="bg-secondary">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="main">Main Warehouse</SelectItem>
                    <SelectItem value="branch1">Branch Store 1</SelectItem>
                    <SelectItem value="branch2">Branch Store 2</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              {paymentType === "credit" && (
                <div className="space-y-2">
                  <Label>Due Date</Label>
                  <Input type="date" className="bg-secondary" />
                </div>
              )}
            </div>
          </div>

          {/* Line Items */}
          <div className="rounded-xl border border-border bg-card">
            <div className="flex items-center justify-between border-b border-border p-4">
              <h3 className="text-lg font-semibold text-card-foreground">Line Items</h3>
              <Button size="sm" onClick={addItem}>
                <Plus className="mr-2 h-4 w-4" />
                Add Item
              </Button>
            </div>
            <Table>
              <TableHeader>
                <TableRow className="border-border hover:bg-transparent">
                  <TableHead>Product</TableHead>
                  <TableHead className="w-24">Qty</TableHead>
                  <TableHead className="w-32">Unit Price</TableHead>
                  <TableHead className="w-24">Disc %</TableHead>
                  <TableHead className="w-24">Tax %</TableHead>
                  <TableHead className="w-32 text-right">Total</TableHead>
                  <TableHead className="w-12"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {items.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} className="h-32 text-center text-muted-foreground">
                      No items added. Click "Add Item" to start.
                    </TableCell>
                  </TableRow>
                ) : (
                  items.map((item) => (
                    <TableRow key={item.id} className="border-border">
                      <TableCell>
                        <Select
                          value={item.productId}
                          onValueChange={(value) => updateItem(item.id, "productId", value)}
                        >
                          <SelectTrigger className="bg-secondary">
                            <SelectValue placeholder="Select product" />
                          </SelectTrigger>
                          <SelectContent>
                            {products.map((product) => (
                              <SelectItem key={product.id} value={product.id}>
                                {product.name} (${product.price})
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </TableCell>
                      <TableCell>
                        <Input
                          type="number"
                          min="1"
                          value={item.quantity}
                          onChange={(e) => updateItem(item.id, "quantity", Number.parseInt(e.target.value) || 1)}
                          className="bg-secondary"
                        />
                      </TableCell>
                      <TableCell>
                        <Input
                          type="number"
                          step="0.01"
                          value={item.unitPrice}
                          onChange={(e) => updateItem(item.id, "unitPrice", Number.parseFloat(e.target.value) || 0)}
                          className="bg-secondary"
                        />
                      </TableCell>
                      <TableCell>
                        <Input
                          type="number"
                          min="0"
                          max="100"
                          value={item.discount}
                          onChange={(e) => updateItem(item.id, "discount", Number.parseFloat(e.target.value) || 0)}
                          className="bg-secondary"
                        />
                      </TableCell>
                      <TableCell>
                        <Input
                          type="number"
                          min="0"
                          value={item.taxRate}
                          onChange={(e) => updateItem(item.id, "taxRate", Number.parseFloat(e.target.value) || 0)}
                          className="bg-secondary"
                        />
                      </TableCell>
                      <TableCell className="text-right font-semibold">${item.total.toFixed(2)}</TableCell>
                      <TableCell>
                        <Button variant="ghost" size="icon" onClick={() => removeItem(item.id)}>
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>

          {/* Notes */}
          <div className="rounded-xl border border-border bg-card p-6">
            <h3 className="text-lg font-semibold text-card-foreground mb-4">Notes</h3>
            <Textarea placeholder="Add any notes or comments..." className="bg-secondary min-h-[100px]" />
          </div>
        </div>

        {/* Summary Panel */}
        <div className="space-y-6">
          <div className="rounded-xl border border-border bg-card p-6 sticky top-24">
            <h3 className="text-lg font-semibold text-card-foreground mb-4">Summary</h3>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Subtotal:</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              {itemDiscounts > 0 && (
                <div className="flex justify-between text-sm text-success">
                  <span>Item Discounts:</span>
                  <span>-${itemDiscounts.toFixed(2)}</span>
                </div>
              )}
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Invoice Discount:</span>
                <div className="flex items-center gap-1">
                  <Input
                    type="number"
                    min="0"
                    max="100"
                    value={discount}
                    onChange={(e) => setDiscount(Number.parseFloat(e.target.value) || 0)}
                    className="w-16 h-8 text-sm bg-secondary"
                  />
                  <span className="text-muted-foreground">%</span>
                </div>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-sm text-success">
                  <span>Discount Amount:</span>
                  <span>-${discountAmount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Tax:</span>
                <span>${taxAmount.toFixed(2)}</span>
              </div>
              <div className="border-t border-border pt-3">
                <div className="flex justify-between text-xl font-bold">
                  <span>Total:</span>
                  <span className="text-primary">${total.toFixed(2)}</span>
                </div>
              </div>
            </div>

            <div className="mt-6 space-y-3">
              <Button className="w-full bg-transparent" variant="outline">
                <Save className="mr-2 h-4 w-4" />
                Save as Draft
              </Button>
              <Button className="w-full">
                <Send className="mr-2 h-4 w-4" />
                Confirm Invoice
              </Button>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  )
}

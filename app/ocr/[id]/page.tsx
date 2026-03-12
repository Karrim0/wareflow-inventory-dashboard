"use client"

import { useState } from "react"
import { MainLayout } from "@/components/layout/main-layout"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { ArrowLeft, CheckCircle, AlertTriangle, Edit2, Save, FileText } from "lucide-react"
import Link from "next/link"
import { cn } from "@/lib/utils"

// Simulated OCR extraction result
const ocrResult = {
  id: "1",
  status: "completed",
  overallConfidence: 94,
  processingTime: 3245,
  originalImage: "/invoice-document-scan.jpg",

  extractedData: {
    document: {
      invoiceNumber: { value: "INV-2024-78542", confidence: 99 },
      invoiceDate: { value: "2024-01-10", confidence: 98 },
      dueDate: { value: "2024-02-09", confidence: 95 },
      currency: { value: "USD", confidence: 100 },
    },
    seller: {
      name: { value: "Tech Supplies Inc.", confidence: 97 },
      address: { value: "456 Industrial Blvd, Suite 200, Chicago, IL 60601", confidence: 92 },
      phone: { value: "+1-312-555-0199", confidence: 94 },
      email: { value: "sales@techsupplies.com", confidence: 96 },
      taxId: { value: "12-3456789", confidence: 98 },
    },
    buyer: {
      name: { value: "ABC Corporation", confidence: 96 },
      address: { value: "123 Business Ave, New York, NY 10001", confidence: 91 },
      phone: { value: "+1-555-0123", confidence: 93 },
      email: { value: "purchasing@abc-corp.com", confidence: 95 },
      taxId: { value: "98-7654321", confidence: 97 },
    },
    items: [
      {
        description: "Laptop Computer - Model X500",
        quantity: 5,
        unitPrice: 899.99,
        taxRate: 8.25,
        lineTotal: 4871.7,
        confidence: 91,
      },
      {
        description: "Wireless Mouse - Ergonomic",
        quantity: 10,
        unitPrice: 45.0,
        taxRate: 8.25,
        lineTotal: 464.44,
        confidence: 88,
      },
      {
        description: "USB-C Hub - 7 Port",
        quantity: 5,
        unitPrice: 79.99,
        taxRate: 8.25,
        lineTotal: 432.95,
        confidence: 92,
      },
    ],
    summary: {
      subtotal: { value: 5327.45, confidence: 95 },
      discount: { value: 22.5, confidence: 89 },
      tax: { value: 441.64, confidence: 94 },
      total: { value: 5769.09, confidence: 96 },
    },
  },
}

function ConfidenceBadge({ confidence }: { confidence: number }) {
  const color = confidence >= 90 ? "text-success" : confidence >= 70 ? "text-warning" : "text-destructive"
  const bgColor = confidence >= 90 ? "bg-success/10" : confidence >= 70 ? "bg-warning/10" : "bg-destructive/10"

  return <span className={cn("text-xs font-medium px-1.5 py-0.5 rounded", color, bgColor)}>{confidence}%</span>
}

export default function OCRResultPage() {
  const [isEditing, setIsEditing] = useState(false)
  const [editedData, setEditedData] = useState(ocrResult.extractedData)

  return (
    <MainLayout title="OCR Results" subtitle="Review and import extracted invoice data">
      <div className="mb-6 flex items-center justify-between">
        <Link href="/ocr">
          <Button variant="ghost" size="sm">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to OCR
          </Button>
        </Link>
        <div className="flex items-center gap-3">
          <Button variant="outline" onClick={() => setIsEditing(!isEditing)}>
            {isEditing ? (
              <>
                <Save className="mr-2 h-4 w-4" />
                Save Changes
              </>
            ) : (
              <>
                <Edit2 className="mr-2 h-4 w-4" />
                Edit Data
              </>
            )}
          </Button>
          <Button>
            <FileText className="mr-2 h-4 w-4" />
            Import as Invoice
          </Button>
        </div>
      </div>

      {/* Confidence Summary */}
      <div className="mb-6 grid gap-4 md:grid-cols-4">
        <div className="rounded-xl border border-border bg-card p-4">
          <div className="flex items-center gap-2 mb-2">
            <CheckCircle className="h-5 w-5 text-success" />
            <span className="text-sm text-muted-foreground">Overall Confidence</span>
          </div>
          <div className="flex items-center gap-2">
            <Progress value={ocrResult.overallConfidence} className="h-2 flex-1 [&>div]:bg-success" />
            <span className="text-lg font-bold text-success">{ocrResult.overallConfidence}%</span>
          </div>
        </div>
        <div className="rounded-xl border border-border bg-card p-4">
          <p className="text-sm text-muted-foreground mb-1">Processing Time</p>
          <p className="text-lg font-semibold">{(ocrResult.processingTime / 1000).toFixed(2)}s</p>
        </div>
        <div className="rounded-xl border border-border bg-card p-4">
          <p className="text-sm text-muted-foreground mb-1">Items Detected</p>
          <p className="text-lg font-semibold">{editedData.items.length} items</p>
        </div>
        <div className="rounded-xl border border-border bg-card p-4">
          <p className="text-sm text-muted-foreground mb-1">Total Amount</p>
          <p className="text-lg font-semibold text-primary">${editedData.summary.total.value.toFixed(2)}</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Original Image */}
        <div className="rounded-xl border border-border bg-card p-6">
          <h3 className="font-semibold text-card-foreground mb-4">Original Invoice</h3>
          <div className="rounded-lg bg-secondary p-4 flex items-center justify-center min-h-[400px]">
            <img
              src={ocrResult.originalImage || "/placeholder.svg"}
              alt="Original invoice"
              className="max-w-full max-h-[500px] rounded-lg"
            />
          </div>
        </div>

        {/* Extracted Data */}
        <div className="space-y-6">
          {/* Document Info */}
          <div className="rounded-xl border border-border bg-card p-6">
            <h3 className="font-semibold text-card-foreground mb-4">Document Information</h3>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label className="text-muted-foreground">Invoice Number</Label>
                  <ConfidenceBadge confidence={editedData.document.invoiceNumber.confidence} />
                </div>
                <Input
                  value={editedData.document.invoiceNumber.value}
                  disabled={!isEditing}
                  className={isEditing ? "bg-secondary" : "bg-muted"}
                />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label className="text-muted-foreground">Invoice Date</Label>
                  <ConfidenceBadge confidence={editedData.document.invoiceDate.confidence} />
                </div>
                <Input
                  type="date"
                  value={editedData.document.invoiceDate.value}
                  disabled={!isEditing}
                  className={isEditing ? "bg-secondary" : "bg-muted"}
                />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label className="text-muted-foreground">Due Date</Label>
                  <ConfidenceBadge confidence={editedData.document.dueDate.confidence} />
                </div>
                <Input
                  type="date"
                  value={editedData.document.dueDate.value}
                  disabled={!isEditing}
                  className={isEditing ? "bg-secondary" : "bg-muted"}
                />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label className="text-muted-foreground">Currency</Label>
                  <ConfidenceBadge confidence={editedData.document.currency.confidence} />
                </div>
                <Input
                  value={editedData.document.currency.value}
                  disabled={!isEditing}
                  className={isEditing ? "bg-secondary" : "bg-muted"}
                />
              </div>
            </div>
          </div>

          {/* Seller Info */}
          <div className="rounded-xl border border-border bg-card p-6">
            <h3 className="font-semibold text-card-foreground mb-4">Seller Information</h3>
            <div className="space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label className="text-muted-foreground">Company Name</Label>
                  <ConfidenceBadge confidence={editedData.seller.name.confidence} />
                </div>
                <Input
                  value={editedData.seller.name.value}
                  disabled={!isEditing}
                  className={isEditing ? "bg-secondary" : "bg-muted"}
                />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label className="text-muted-foreground">Address</Label>
                  <ConfidenceBadge confidence={editedData.seller.address.confidence} />
                </div>
                <Input
                  value={editedData.seller.address.value}
                  disabled={!isEditing}
                  className={isEditing ? "bg-secondary" : "bg-muted"}
                />
              </div>
            </div>
          </div>

          {/* Buyer Info */}
          <div className="rounded-xl border border-border bg-card p-6">
            <h3 className="font-semibold text-card-foreground mb-4">Buyer Information</h3>
            <div className="space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label className="text-muted-foreground">Company Name</Label>
                  <ConfidenceBadge confidence={editedData.buyer.name.confidence} />
                </div>
                {isEditing ? (
                  <Select defaultValue="abc">
                    <SelectTrigger className="bg-secondary">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="abc">ABC Corporation (Match found)</SelectItem>
                      <SelectItem value="new">Create New Customer</SelectItem>
                    </SelectContent>
                  </Select>
                ) : (
                  <div className="flex items-center gap-2">
                    <Input value={editedData.buyer.name.value} disabled className="bg-muted flex-1" />
                    <Badge variant="outline" className="bg-success/10 text-success border-success/20">
                      Match found
                    </Badge>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Line Items */}
      <div className="mt-6 rounded-xl border border-border bg-card">
        <div className="flex items-center justify-between border-b border-border p-4">
          <h3 className="font-semibold text-card-foreground">Line Items</h3>
          {editedData.items.some((item) => item.confidence < 90) && (
            <div className="flex items-center gap-2 text-warning">
              <AlertTriangle className="h-4 w-4" />
              <span className="text-sm">Some items have low confidence</span>
            </div>
          )}
        </div>
        <Table>
          <TableHeader>
            <TableRow className="border-border hover:bg-transparent">
              <TableHead>Description</TableHead>
              <TableHead className="text-right">Qty</TableHead>
              <TableHead className="text-right">Unit Price</TableHead>
              <TableHead className="text-right">Tax %</TableHead>
              <TableHead className="text-right">Total</TableHead>
              <TableHead className="text-right">Confidence</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {editedData.items.map((item, index) => (
              <TableRow key={index} className={cn("border-border", item.confidence < 80 && "bg-warning/5")}>
                <TableCell>
                  {isEditing ? <Input value={item.description} className="bg-secondary" /> : item.description}
                </TableCell>
                <TableCell className="text-right">
                  {isEditing ? (
                    <Input type="number" value={item.quantity} className="bg-secondary w-20 text-right" />
                  ) : (
                    item.quantity
                  )}
                </TableCell>
                <TableCell className="text-right">
                  {isEditing ? (
                    <Input type="number" step="0.01" value={item.unitPrice} className="bg-secondary w-24 text-right" />
                  ) : (
                    `$${item.unitPrice.toFixed(2)}`
                  )}
                </TableCell>
                <TableCell className="text-right">{item.taxRate}%</TableCell>
                <TableCell className="text-right font-semibold">${item.lineTotal.toFixed(2)}</TableCell>
                <TableCell className="text-right">
                  <ConfidenceBadge confidence={item.confidence} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <div className="border-t border-border p-4">
          <div className="flex justify-end">
            <div className="w-64 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Subtotal:</span>
                <span>${editedData.summary.subtotal.value.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm text-success">
                <span>Discount:</span>
                <span>-${editedData.summary.discount.value.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Tax:</span>
                <span>${editedData.summary.tax.value.toFixed(2)}</span>
              </div>
              <div className="flex justify-between font-bold text-lg border-t border-border pt-2">
                <span>Total:</span>
                <span>${editedData.summary.total.value.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Import Options */}
      <div className="mt-6 rounded-xl border border-border bg-card p-6">
        <h3 className="font-semibold text-card-foreground mb-4">Import Options</h3>
        <div className="grid gap-4 md:grid-cols-3">
          <div className="space-y-2">
            <Label>Map to Customer</Label>
            <Select defaultValue="abc">
              <SelectTrigger className="bg-secondary">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="abc">ABC Corporation</SelectItem>
                <SelectItem value="xyz">XYZ Limited</SelectItem>
                <SelectItem value="new">Create New Customer</SelectItem>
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
          <div className="space-y-2">
            <Label>Payment Type</Label>
            <Select defaultValue="credit">
              <SelectTrigger className="bg-secondary">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="cash">Cash</SelectItem>
                <SelectItem value="credit">Credit</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <div className="mt-6 flex justify-end gap-3">
          <Button variant="outline">Cancel</Button>
          <Button>
            <FileText className="mr-2 h-4 w-4" />
            Import as Invoice
          </Button>
        </div>
      </div>
    </MainLayout>
  )
}

"use client"

import { useState } from "react"
import { MainLayout } from "@/components/layout/main-layout"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Plus, Minus, Trash2, CreditCard, Banknote, User, Barcode } from "lucide-react"
import { cn } from "@/lib/utils"

const products = [
  { id: "1", name: "Widget Pro", sku: "WGT-PRO-001", price: 150.0, stock: 45, category: "Electronics" },
  { id: "2", name: "Gadget Plus", sku: "GDG-PLS-002", price: 280.0, stock: 23, category: "Electronics" },
  { id: "3", name: "Accessory X", sku: "ACC-X-003", price: 45.0, stock: 120, category: "Accessories" },
  { id: "4", name: "Component Y", sku: "CMP-Y-004", price: 85.0, stock: 67, category: "Parts" },
  { id: "5", name: "Part Z", sku: "PRT-Z-005", price: 60.0, stock: 89, category: "Parts" },
  { id: "6", name: "Cable USB-C", sku: "CBL-USC-006", price: 25.0, stock: 200, category: "Accessories" },
  { id: "7", name: "Power Adapter", sku: "PWR-ADP-007", price: 35.0, stock: 150, category: "Accessories" },
  { id: "8", name: "Screen Protector", sku: "SCR-PRT-008", price: 15.0, stock: 300, category: "Accessories" },
]

const categories = ["All", "Electronics", "Accessories", "Parts"]

interface CartItem {
  id: string
  name: string
  sku: string
  price: number
  quantity: number
}

export default function POSPage() {
  const [cart, setCart] = useState<CartItem[]>([])
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [searchQuery, setSearchQuery] = useState("")
  const [discount, setDiscount] = useState(0)
  const [paymentType, setPaymentType] = useState<"cash" | "credit">("cash")

  const filteredProducts = products.filter((product) => {
    const matchesCategory = selectedCategory === "All" || product.category === selectedCategory
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.sku.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const addToCart = (product: (typeof products)[0]) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id)
      if (existing) {
        return prev.map((item) => (item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item))
      }
      return [...prev, { id: product.id, name: product.name, sku: product.sku, price: product.price, quantity: 1 }]
    })
  }

  const updateQuantity = (id: string, delta: number) => {
    setCart((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item)),
    )
  }

  const removeFromCart = (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id))
  }

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const discountAmount = (subtotal * discount) / 100
  const tax = (subtotal - discountAmount) * 0.05
  const total = subtotal - discountAmount + tax

  return (
    <MainLayout title="Point of Sale" subtitle="Quick sales interface">
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Products Grid */}
        <div className="lg:col-span-2 space-y-4">
          {/* Search and Filters */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search products or scan barcode..."
                className="pl-9 bg-secondary"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="flex items-center gap-2">
              {categories.map((cat) => (
                <Button
                  key={cat}
                  variant={selectedCategory === cat ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </Button>
              ))}
            </div>
          </div>

          {/* Barcode Scanner */}
          <div className="rounded-xl border border-border bg-card p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <Barcode className="h-5 w-5 text-primary" />
              </div>
              <div className="flex-1">
                <Input placeholder="Scan barcode or enter manually..." className="bg-secondary" />
              </div>
            </div>
          </div>

          {/* Products Grid */}
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((product) => (
              <button
                key={product.id}
                onClick={() => addToCart(product)}
                className="rounded-xl border border-border bg-card p-4 text-left hover:border-primary/50 hover:bg-secondary/50 transition-all"
              >
                <div className="flex h-20 items-center justify-center rounded-lg bg-secondary mb-3">
                  <span className="text-2xl text-muted-foreground">{product.name.charAt(0)}</span>
                </div>
                <p className="font-medium text-card-foreground truncate">{product.name}</p>
                <p className="text-xs text-muted-foreground">{product.sku}</p>
                <div className="mt-2 flex items-center justify-between">
                  <span className="font-bold text-primary">${product.price.toFixed(2)}</span>
                  <Badge
                    variant="outline"
                    className={cn(
                      product.stock > 20 ? "text-success border-success/20" : "text-warning border-warning/20",
                    )}
                  >
                    {product.stock} in stock
                  </Badge>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Cart Panel */}
        <div className="rounded-xl border border-border bg-card flex flex-col h-[calc(100vh-180px)] sticky top-24">
          {/* Customer Selection */}
          <div className="border-b border-border p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary">
                <User className="h-4 w-4 text-muted-foreground" />
              </div>
              <Select defaultValue="walkin">
                <SelectTrigger className="flex-1 bg-secondary">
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
          </div>

          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto p-4">
            {cart.length === 0 ? (
              <div className="flex h-full flex-col items-center justify-center text-center">
                <div className="rounded-full bg-secondary p-4 mb-3">
                  <Barcode className="h-8 w-8 text-muted-foreground" />
                </div>
                <p className="text-muted-foreground">No items in cart</p>
                <p className="text-sm text-muted-foreground">Scan or select products to add</p>
              </div>
            ) : (
              <div className="space-y-3">
                {cart.map((item) => (
                  <div key={item.id} className="rounded-lg border border-border bg-secondary/50 p-3">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <p className="font-medium text-card-foreground">{item.name}</p>
                        <p className="text-xs text-muted-foreground">{item.sku}</p>
                      </div>
                      <button onClick={() => removeFromCart(item.id)}>
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </button>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-7 w-7 bg-transparent"
                          onClick={() => updateQuantity(item.id, -1)}
                        >
                          <Minus className="h-3 w-3" />
                        </Button>
                        <span className="w-8 text-center font-medium">{item.quantity}</span>
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-7 w-7 bg-transparent"
                          onClick={() => updateQuantity(item.id, 1)}
                        >
                          <Plus className="h-3 w-3" />
                        </Button>
                      </div>
                      <span className="font-semibold">${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Cart Summary */}
          <div className="border-t border-border p-4 space-y-3">
            {/* Discount */}
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">Discount:</span>
              <div className="flex items-center gap-1">
                <Input
                  type="number"
                  value={discount}
                  onChange={(e) => setDiscount(Number(e.target.value))}
                  className="w-16 h-8 text-sm bg-secondary"
                />
                <span className="text-sm text-muted-foreground">%</span>
              </div>
            </div>

            {/* Totals */}
            <div className="space-y-1 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal:</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-success">
                  <span>Discount ({discount}%):</span>
                  <span>-${discountAmount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-muted-foreground">Tax (5%):</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-lg font-bold pt-2 border-t border-border">
                <span>Total:</span>
                <span className="text-primary">${total.toFixed(2)}</span>
              </div>
            </div>

            {/* Payment Type */}
            <div className="grid grid-cols-2 gap-2">
              <Button
                variant={paymentType === "cash" ? "default" : "outline"}
                className="w-full"
                onClick={() => setPaymentType("cash")}
              >
                <Banknote className="mr-2 h-4 w-4" />
                Cash
              </Button>
              <Button
                variant={paymentType === "credit" ? "default" : "outline"}
                className="w-full"
                onClick={() => setPaymentType("credit")}
              >
                <CreditCard className="mr-2 h-4 w-4" />
                Credit
              </Button>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-2 gap-2">
              <Button variant="outline" onClick={() => setCart([])}>
                Clear Cart
              </Button>
              <Button disabled={cart.length === 0}>Complete Sale</Button>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  )
}

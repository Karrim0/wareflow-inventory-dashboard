"use client"

import { useState } from "react"
import { MainLayout } from "@/components/layout/main-layout"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Plus, Warehouse, Edit, MapPin, Phone, User } from "lucide-react"

const stores = [
  {
    id: "1",
    code: "MAIN",
    name: "Main Warehouse",
    address: "456 Industrial Blvd, Chicago, IL 60601",
    phone: "+1-312-555-0100",
    manager: "John Doe",
    isMain: true,
    productCount: 1250,
    totalValue: 458920,
    status: "active",
  },
  {
    id: "2",
    code: "BR01",
    name: "Branch Store 1",
    address: "789 Retail Ave, New York, NY 10001",
    phone: "+1-212-555-0200",
    manager: "Jane Smith",
    isMain: false,
    productCount: 450,
    totalValue: 125600,
    status: "active",
  },
  {
    id: "3",
    code: "BR02",
    name: "Branch Store 2",
    address: "321 Commerce St, Los Angeles, CA 90001",
    phone: "+1-213-555-0300",
    manager: "Mike Johnson",
    isMain: false,
    productCount: 380,
    totalValue: 98500,
    status: "active",
  },
]

export default function StoresPage() {
  const [modalOpen, setModalOpen] = useState(false)

  return (
    <MainLayout title="Stores & Warehouses" subtitle="Manage store locations">
      <div className="mb-6 flex items-center justify-between">
        <Badge variant="secondary">{stores.length} locations</Badge>
        <Button onClick={() => setModalOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Add Store
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {stores.map((store) => (
          <div key={store.id} className="rounded-xl border border-border bg-card p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Warehouse className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-card-foreground">{store.name}</h3>
                    {store.isMain && <Badge className="bg-primary/10 text-primary">Main</Badge>}
                  </div>
                  <p className="text-sm text-muted-foreground font-mono">{store.code}</p>
                </div>
              </div>
              <Button variant="ghost" size="icon">
                <Edit className="h-4 w-4" />
              </Button>
            </div>

            <div className="space-y-3 mb-4">
              <div className="flex items-start gap-2 text-sm">
                <MapPin className="h-4 w-4 text-muted-foreground mt-0.5" />
                <span className="text-muted-foreground">{store.address}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Phone className="h-4 w-4 text-muted-foreground" />
                <span className="text-muted-foreground">{store.phone}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <User className="h-4 w-4 text-muted-foreground" />
                <span className="text-muted-foreground">{store.manager}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border">
              <div>
                <p className="text-sm text-muted-foreground">Products</p>
                <p className="text-lg font-semibold">{store.productCount.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Stock Value</p>
                <p className="text-lg font-semibold text-primary">${store.totalValue.toLocaleString()}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add Store Modal */}
      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent className="max-w-lg bg-card border-border">
          <DialogHeader>
            <DialogTitle className="text-card-foreground">Add New Store</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label>Store Code</Label>
                <Input className="bg-secondary" placeholder="e.g., BR03" />
              </div>
              <div className="space-y-2">
                <Label>Store Name</Label>
                <Input className="bg-secondary" placeholder="Branch Store 3" />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Address</Label>
              <Textarea className="bg-secondary" placeholder="Full store address" />
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label>Phone</Label>
                <Input className="bg-secondary" placeholder="+1-555-0000" />
              </div>
              <div className="space-y-2">
                <Label>Manager</Label>
                <Select>
                  <SelectTrigger className="bg-secondary">
                    <SelectValue placeholder="Select manager" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="john">John Doe</SelectItem>
                    <SelectItem value="jane">Jane Smith</SelectItem>
                    <SelectItem value="mike">Mike Johnson</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="flex justify-end gap-3 pt-4">
              <Button variant="outline" onClick={() => setModalOpen(false)}>
                Cancel
              </Button>
              <Button onClick={() => setModalOpen(false)}>Add Store</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </MainLayout>
  )
}

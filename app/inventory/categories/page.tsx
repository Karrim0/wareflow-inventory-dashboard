"use client"

import { useState } from "react"
import { MainLayout } from "@/components/layout/main-layout"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Plus, Edit, Trash2, FolderTree, ChevronRight } from "lucide-react"

const categories = [
  {
    id: "1",
    name: "Electronics",
    slug: "electronics",
    productCount: 45,
    children: [
      { id: "1-1", name: "Computers", productCount: 15 },
      { id: "1-2", name: "Phones", productCount: 20 },
      { id: "1-3", name: "Tablets", productCount: 10 },
    ],
  },
  {
    id: "2",
    name: "Accessories",
    slug: "accessories",
    productCount: 78,
    children: [
      { id: "2-1", name: "Cables", productCount: 30 },
      { id: "2-2", name: "Cases", productCount: 25 },
      { id: "2-3", name: "Chargers", productCount: 23 },
    ],
  },
  {
    id: "3",
    name: "Parts",
    slug: "parts",
    productCount: 120,
    children: [
      { id: "3-1", name: "Hardware", productCount: 60 },
      { id: "3-2", name: "Components", productCount: 40 },
      { id: "3-3", name: "Tools", productCount: 20 },
    ],
  },
  {
    id: "4",
    name: "Consumables",
    slug: "consumables",
    productCount: 35,
    children: [],
  },
]

export default function CategoriesPage() {
  const [modalOpen, setModalOpen] = useState(false)
  const [expandedCategories, setExpandedCategories] = useState<string[]>(["1", "2"])

  const toggleCategory = (id: string) => {
    setExpandedCategories((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]))
  }

  return (
    <MainLayout title="Categories" subtitle="Organize your product catalog">
      <div className="mb-6 flex items-center justify-between">
        <Badge variant="secondary">{categories.length} categories</Badge>
        <Button onClick={() => setModalOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Add Category
        </Button>
      </div>

      <div className="rounded-xl border border-border bg-card">
        <div className="border-b border-border p-4">
          <div className="flex items-center gap-2">
            <FolderTree className="h-5 w-5 text-muted-foreground" />
            <span className="font-medium text-card-foreground">Category Hierarchy</span>
          </div>
        </div>
        <div className="divide-y divide-border">
          {categories.map((category) => (
            <div key={category.id}>
              <div
                className="flex items-center justify-between p-4 hover:bg-secondary/50 cursor-pointer transition-colors"
                onClick={() => category.children.length > 0 && toggleCategory(category.id)}
              >
                <div className="flex items-center gap-3">
                  {category.children.length > 0 && (
                    <ChevronRight
                      className={`h-4 w-4 text-muted-foreground transition-transform ${
                        expandedCategories.includes(category.id) ? "rotate-90" : ""
                      }`}
                    />
                  )}
                  {category.children.length === 0 && <div className="w-4" />}
                  <div>
                    <p className="font-medium text-card-foreground">{category.name}</p>
                    <p className="text-sm text-muted-foreground">{category.productCount} products</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="icon" onClick={(e) => e.stopPropagation()}>
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon" onClick={(e) => e.stopPropagation()}>
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              </div>
              {expandedCategories.includes(category.id) && category.children.length > 0 && (
                <div className="ml-8 border-l border-border">
                  {category.children.map((child) => (
                    <div
                      key={child.id}
                      className="flex items-center justify-between p-4 pl-6 hover:bg-secondary/50 transition-colors"
                    >
                      <div>
                        <p className="font-medium text-card-foreground">{child.name}</p>
                        <p className="text-sm text-muted-foreground">{child.productCount} products</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button variant="ghost" size="icon">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon">
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Category Modal */}
      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent className="max-w-md bg-card border-border">
          <DialogHeader>
            <DialogTitle className="text-card-foreground">Add Category</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Category Name</Label>
              <Input className="bg-secondary" placeholder="Enter category name" />
            </div>
            <div className="space-y-2">
              <Label>Parent Category (Optional)</Label>
              <Select>
                <SelectTrigger className="bg-secondary">
                  <SelectValue placeholder="Select parent category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">None (Top Level)</SelectItem>
                  {categories.map((cat) => (
                    <SelectItem key={cat.id} value={cat.id}>
                      {cat.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Description</Label>
              <Input className="bg-secondary" placeholder="Category description" />
            </div>
            <div className="flex justify-end gap-3 pt-4">
              <Button variant="outline" onClick={() => setModalOpen(false)}>
                Cancel
              </Button>
              <Button onClick={() => setModalOpen(false)}>Add Category</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </MainLayout>
  )
}

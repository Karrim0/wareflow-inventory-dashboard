"use client"

import { useState } from "react"
import { MainLayout } from "@/components/layout/main-layout"
import { DataTable } from "@/components/ui/data-table"
import { ProductFormModal } from "@/components/inventory/product-form-modal"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Plus, MoreHorizontal, Edit, Trash2, Eye } from "lucide-react"

const products = [
  {
    id: "1",
    sku: "WGT-PRO-001",
    name: "Widget Pro",
    category: "Electronics",
    costPrice: 95.0,
    sellingPrice: 150.0,
    unit: "piece",
    stock: 45,
    minStock: 10,
    status: "active",
  },
  {
    id: "2",
    sku: "GDG-PLS-002",
    name: "Gadget Plus",
    category: "Electronics",
    costPrice: 180.0,
    sellingPrice: 280.0,
    unit: "piece",
    stock: 3,
    minStock: 15,
    status: "low-stock",
  },
  {
    id: "3",
    sku: "ACC-X-003",
    name: "Accessory X",
    category: "Accessories",
    costPrice: 25.0,
    sellingPrice: 45.0,
    unit: "piece",
    stock: 120,
    minStock: 20,
    status: "active",
  },
  {
    id: "4",
    sku: "CMP-Y-004",
    name: "Component Y",
    category: "Parts",
    costPrice: 50.0,
    sellingPrice: 85.0,
    unit: "piece",
    stock: 0,
    minStock: 10,
    status: "out-of-stock",
  },
  {
    id: "5",
    sku: "PRT-Z-005",
    name: "Part Z",
    category: "Parts",
    costPrice: 35.0,
    sellingPrice: 60.0,
    unit: "piece",
    stock: 67,
    minStock: 15,
    status: "active",
  },
]

const statusStyles = {
  active: "bg-success/10 text-success border-success/20",
  "low-stock": "bg-warning/10 text-warning border-warning/20",
  "out-of-stock": "bg-destructive/10 text-destructive border-destructive/20",
}

export default function ProductsPage() {
  const [modalOpen, setModalOpen] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState<(typeof products)[0] | undefined>()

  const columns = [
    { key: "sku", header: "SKU" },
    { key: "name", header: "Product Name" },
    { key: "category", header: "Category" },
    {
      key: "costPrice",
      header: "Cost Price",
      render: (item: (typeof products)[0]) => `$${item.costPrice.toFixed(2)}`,
    },
    {
      key: "sellingPrice",
      header: "Selling Price",
      render: (item: (typeof products)[0]) => `$${item.sellingPrice.toFixed(2)}`,
    },
    {
      key: "stock",
      header: "Stock",
      render: (item: (typeof products)[0]) => (
        <span className={item.stock <= item.minStock ? "text-destructive font-semibold" : ""}>{item.stock}</span>
      ),
    },
    {
      key: "status",
      header: "Status",
      render: (item: (typeof products)[0]) => (
        <Badge variant="outline" className={statusStyles[item.status as keyof typeof statusStyles]}>
          {item.status.replace("-", " ")}
        </Badge>
      ),
    },
    {
      key: "actions",
      header: "",
      render: (item: (typeof products)[0]) => (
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
            <DropdownMenuItem
              onClick={() => {
                setSelectedProduct(item)
                setModalOpen(true)
              }}
            >
              <Edit className="mr-2 h-4 w-4" /> Edit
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
    <MainLayout title="Products" subtitle="Manage your product catalog">
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Badge variant="secondary">{products.length} products</Badge>
          <Badge variant="outline" className="bg-warning/10 text-warning border-warning/20">
            {products.filter((p) => p.status === "low-stock").length} low stock
          </Badge>
        </div>
        <Button
          onClick={() => {
            setSelectedProduct(undefined)
            setModalOpen(true)
          }}
        >
          <Plus className="mr-2 h-4 w-4" />
          Add Product
        </Button>
      </div>

      <DataTable
        columns={columns}
        data={products}
        searchPlaceholder="Search products..."
        onSearch={(query) => console.log("Search:", query)}
        pagination={{
          page: 1,
          totalPages: 3,
          onPageChange: (page) => console.log("Page:", page),
        }}
      />

      <ProductFormModal open={modalOpen} onOpenChange={setModalOpen} product={selectedProduct} />
    </MainLayout>
  )
}

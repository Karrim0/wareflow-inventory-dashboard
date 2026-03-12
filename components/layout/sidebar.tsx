"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  CreditCard,
  BarChart3,
  Settings,
  Warehouse,
  ScanLine,
  ChevronDown,
  LogOut,
} from "lucide-react"
import { useState } from "react"
import { useLanguage } from "@/contexts/language-context"

interface NavItem {
  nameKey: string
  href?: string
  icon: any
  childrenKey?: string[]
  children?: Array<{ nameKey: string; href: string }>
}

const getNavigation = (t: (key: string) => string): NavItem[] => [
  { nameKey: "nav.dashboard", href: "/", icon: LayoutDashboard },
  {
    nameKey: "nav.inventory",
    icon: Package,
    children: [
      { nameKey: "inventory.products", href: "/inventory/products" },
      { nameKey: "inventory.categories", href: "/inventory/categories" },
      { nameKey: "inventory.stock", href: "/inventory/stock" },
      { nameKey: "inventory.movements", href: "/inventory/movements" },
    ],
  },
  {
    nameKey: "nav.sales",
    icon: ShoppingCart,
    children: [
      { nameKey: "sales.pos", href: "/sales/pos" },
      { nameKey: "sales.invoices", href: "/sales/invoices" },
      { nameKey: "sales.title", href: "/sales/returns" },
    ],
  },
  { nameKey: "nav.customers", href: "/customers", icon: Users },
  { nameKey: "nav.payments", href: "/payments", icon: CreditCard },
  { nameKey: "nav.reports", href: "/reports", icon: BarChart3 },
  { nameKey: "nav.ocr", href: "/ocr", icon: ScanLine },
  { nameKey: "nav.stores", href: "/stores", icon: Warehouse },
  { nameKey: "nav.settings", href: "/settings", icon: Settings },
]

export function Sidebar() {
  const pathname = usePathname()
  const { t } = useLanguage()
  const [expandedItems, setExpandedItems] = useState<string[]>(["nav.inventory", "nav.sales"])
  const navigation = getNavigation(t)

  const toggleExpand = (name: string) => {
    setExpandedItems((prev) => (prev.includes(name) ? prev.filter((item) => item !== name) : [...prev, name]))
  }

  return (
    <aside className="fixed left-0 top-0 z-40 h-screen w-64 border-r border-sidebar-border bg-sidebar">
      <div className="flex h-full flex-col">
        {/* Logo */}
        <div className="flex h-16 items-center gap-2 border-b border-sidebar-border px-6">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
            <Warehouse className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="text-lg font-semibold text-sidebar-foreground">WareFlow</span>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
          {navigation.map((item) => {
            const isActive = item.href === pathname
            const hasChildren = item.children && item.children.length > 0
            const isExpanded = expandedItems.includes(item.nameKey)
            const isChildActive = hasChildren && item.children?.some((child) => child.href === pathname)
            const itemName = t(item.nameKey)

            if (hasChildren) {
              return (
                <div key={item.nameKey}>
                  <button
                    onClick={() => toggleExpand(item.nameKey)}
                    className={cn(
                      "flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                      isChildActive
                        ? "bg-sidebar-accent text-sidebar-accent-foreground"
                        : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <item.icon className="h-5 w-5" />
                      {itemName}
                    </div>
                    <ChevronDown className={cn("h-4 w-4 transition-transform", isExpanded && "rotate-180")} />
                  </button>
                  {isExpanded && (
                    <div className="ml-4 mt-1 space-y-1 border-l border-sidebar-border pl-4">
                      {item.children?.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className={cn(
                            "block rounded-lg px-3 py-2 text-sm transition-colors",
                            pathname === child.href
                              ? "bg-primary text-primary-foreground"
                              : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                          )}
                        >
                          {t(child.nameKey)}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              )
            }

            return (
              <Link
                key={item.nameKey}
                href={item.href!}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                )}
              >
                <item.icon className="h-5 w-5" />
                {itemName}
              </Link>
            )
          })}
        </nav>

        {/* User section */}
        <div className="border-t border-sidebar-border p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-sidebar-accent">
              <span className="text-sm font-medium text-sidebar-foreground">JD</span>
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-sidebar-foreground">John Doe</p>
              <p className="text-xs text-sidebar-foreground/60">Admin</p>
            </div>
            <button className="rounded-lg p-2 text-sidebar-foreground/60 hover:bg-sidebar-accent hover:text-sidebar-foreground">
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </aside>
  )
}

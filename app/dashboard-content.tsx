'use client'

import { useLanguage } from "@/contexts/language-context"
import { MainLayout } from "@/components/layout/main-layout"
import { StatCard } from "@/components/dashboard/stat-card"
import { SalesChart } from "@/components/dashboard/sales-chart"
import { RecentInvoices } from "@/components/dashboard/recent-invoices"
import { LowStockAlerts } from "@/components/dashboard/low-stock-alerts"
import { TopProducts } from "@/components/dashboard/top-products"
import { OverdueCollections } from "@/components/dashboard/overdue-collections"
import { DollarSign, ShoppingCart, Users, Package } from "lucide-react"

export function DashboardContent() {
  const { t } = useLanguage()

  return (
    <MainLayout title={t('dashboard.title')} subtitle={t('dashboard.welcome')}>
      {/* Stats Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title={t('dashboard.todaysSales')}
          value="ر.س 12,450"
          change={15.2}
          changeLabel={t('dashboard.vsYesterday')}
          icon={DollarSign}
          iconColor="text-success"
        />
        <StatCard
          title={t('dashboard.monthlySales')}
          value="ر.س 284,320"
          change={8.5}
          changeLabel={t('dashboard.vsLastMonth')}
          icon={ShoppingCart}
          iconColor="text-primary"
        />
        <StatCard
          title={t('dashboard.totalCustomers')}
          value="385"
          change={12}
          changeLabel={t('dashboard.newThisMonth')}
          icon={Users}
          iconColor="text-accent"
        />
        <StatCard
          title={t('dashboard.lowStockItems')}
          value="12"
          change={-25}
          changeLabel={t('dashboard.fromLastWeek')}
          icon={Package}
          iconColor="text-warning"
        />
      </div>

      {/* Charts Row */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <SalesChart />
        </div>
        <div className="space-y-6">
          <TopProducts />
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid gap-6 lg:grid-cols-2">
        <RecentInvoices />
        <div className="space-y-6">
          <LowStockAlerts />
          <OverdueCollections />
        </div>
      </div>
    </MainLayout>
  )
}

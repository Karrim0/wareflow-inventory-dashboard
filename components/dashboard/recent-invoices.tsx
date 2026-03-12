import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

const invoices = [
  {
    id: "فاتورة-001",
    customer: "شركة النور التجارية",
    amount: 1200.0,
    statusAr: "مدفوعة",
    status: "paid",
    date: "2024-01-15",
  },
  {
    id: "فاتورة-002",
    customer: "مؤسسة التقدم",
    amount: 3400.0,
    statusAr: "قيد الانتظار",
    status: "pending",
    date: "2024-01-14",
  },
  {
    id: "فاتورة-003",
    customer: "شركة الصناعات المتقدمة",
    amount: 890.0,
    statusAr: "جزئية",
    status: "partial",
    date: "2024-01-13",
  },
  {
    id: "فاتورة-004",
    customer: "مؤسسة التطوير",
    amount: 2100.0,
    statusAr: "مدفوعة",
    status: "paid",
    date: "2024-01-12",
  },
  {
    id: "فاتورة-005",
    customer: "شركة الخدمات",
    amount: 4500.0,
    statusAr: "متأخرة",
    status: "overdue",
    date: "2024-01-11",
  },
]

const statusStyles = {
  paid: "bg-success/10 text-success border-success/20",
  pending: "bg-warning/10 text-warning border-warning/20",
  partial: "bg-primary/10 text-primary border-primary/20",
  overdue: "bg-destructive/10 text-destructive border-destructive/20",
}

export function RecentInvoices() {
  return (
    <div className="rounded-xl border border-border bg-card">
      <div className="border-b border-border p-6">
        <h3 className="text-lg font-semibold text-card-foreground">الفواتير الأخيرة</h3>
        <p className="text-sm text-muted-foreground">آخر معاملات البيع</p>
      </div>
      <div className="divide-y divide-border">
        {invoices.map((invoice) => (
          <div
            key={invoice.id}
            className="flex items-center justify-between p-4 hover:bg-secondary/50 transition-colors"
          >
            <div className="flex items-center gap-4">
              <div>
                <p className="font-medium text-card-foreground">{invoice.id}</p>
                <p className="text-sm text-muted-foreground">{invoice.customer}</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="font-semibold text-card-foreground">ر.س {invoice.amount.toLocaleString('ar-SA')}</p>
                <p className="text-xs text-muted-foreground">{invoice.date}</p>
              </div>
              <Badge
                variant="outline"
                className={cn("capitalize", statusStyles[invoice.status as keyof typeof statusStyles])}
              >
                {invoice.statusAr}
              </Badge>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

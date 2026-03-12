import { Clock } from "lucide-react"
import { Button } from "@/components/ui/button"

const overdueCustomers = [
  { name: "شركة النور", amount: 5200, days: 45, email: "info@alnoor.com" },
  { name: "مؤسسة التقدم", amount: 2800, days: 32, email: "info@progress.com" },
  { name: "شركة الخدمات", amount: 1500, days: 15, email: "info@services.com" },
  { name: "مؤسسة التطوير", amount: 3400, days: 60, email: "info@dev.com" },
]

export function OverdueCollections() {
  return (
    <div className="rounded-xl border border-border bg-card">
      <div className="flex items-center justify-between border-b border-border p-6">
        <div>
          <h3 className="text-lg font-semibold text-card-foreground">الفواتير المتأخرة</h3>
          <p className="text-sm text-muted-foreground">الذمم المدينة المعلقة</p>
        </div>
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-warning/10">
          <Clock className="h-5 w-5 text-warning" />
        </div>
      </div>
      <div className="divide-y divide-border">
        {overdueCustomers.map((customer) => (
          <div
            key={customer.email}
            className="flex items-center justify-between p-4 hover:bg-secondary/50 transition-colors"
          >
            <div>
              <p className="font-medium text-card-foreground">{customer.name}</p>
              <p className="text-sm text-muted-foreground">متأخر منذ {customer.days} يوم</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-semibold text-card-foreground">ر.س {customer.amount.toLocaleString('ar-SA')}</span>
              <Button size="sm" variant="outline">
                تذكير
              </Button>
            </div>
          </div>
        ))}
      </div>
      <div className="border-t border-border p-4">
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">إجمالي المتأخرات:</span>
          <span className="text-lg font-bold text-destructive">ر.س 12,900</span>
        </div>
      </div>
    </div>
  )
}

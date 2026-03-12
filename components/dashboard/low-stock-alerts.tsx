import { AlertTriangle } from "lucide-react"
import { Progress } from "@/components/ui/progress"

const lowStockItems = [
  { name: "كيس الأرز الممتاز", sku: "أرز-001", current: 5, min: 10, store: "المستودع الرئيسي" },
  { name: "علبة زيت الطهي", sku: "زيت-002", current: 3, min: 15, store: "المستودع الرئيسي" },
  { name: "ملح مكرر", sku: "ملح-003", current: 8, min: 20, store: "الفرع الأول" },
  { name: "دقيق أبيض", sku: "دقيق-004", current: 2, min: 10, store: "المستودع الرئيسي" },
]

export function LowStockAlerts() {
  return (
    <div className="rounded-xl border border-border bg-card">
      <div className="flex items-center justify-between border-b border-border p-6">
        <div>
          <h3 className="text-lg font-semibold text-card-foreground">تنبيهات المخزون المنخفض</h3>
          <p className="text-sm text-muted-foreground">عناصر أقل من الحد الأدنى للمخزون</p>
        </div>
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-destructive/10">
          <AlertTriangle className="h-5 w-5 text-destructive" />
        </div>
      </div>
      <div className="divide-y divide-border">
        {lowStockItems.map((item) => (
          <div key={item.sku} className="p-4">
            <div className="flex items-center justify-between mb-2">
              <div>
                <p className="font-medium text-card-foreground">{item.name}</p>
                <p className="text-xs text-muted-foreground">
                  {item.sku} - {item.store}
                </p>
              </div>
              <span className="text-sm font-semibold text-destructive">
                {item.current}/{item.min}
              </span>
            </div>
            <Progress value={(item.current / item.min) * 100} className="h-2 bg-secondary" />
          </div>
        ))}
      </div>
    </div>
  )
}

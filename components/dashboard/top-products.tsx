import { TrendingUp } from "lucide-react"

const topProducts = [
  { name: "كيس الأرز الممتاز", sales: 245, revenue: 24500, growth: 12 },
  { name: "علبة زيت الطهي", sales: 182, revenue: 18200, growth: 8 },
  { name: "ملح مكرر فاخر", sales: 128, revenue: 12800, growth: -3 },
  { name: "دقيق أبيض عالي الجودة", sales: 105, revenue: 10500, growth: 15 },
  { name: "سكر بني طبيعي", sales: 89, revenue: 8900, growth: 5 },
]

export function TopProducts() {
  return (
    <div className="rounded-xl border border-border bg-card">
      <div className="border-b border-border p-6">
        <h3 className="text-lg font-semibold text-card-foreground">أفضل المنتجات</h3>
        <p className="text-sm text-muted-foreground">الأكثر مبيعاً هذا الشهر</p>
      </div>
      <div className="divide-y divide-border">
        {topProducts.map((product, index) => (
          <div key={product.name} className="flex items-center gap-4 p-4 hover:bg-secondary/50 transition-colors">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-secondary text-sm font-semibold text-muted-foreground">
              {index + 1}
            </div>
            <div className="flex-1">
              <p className="font-medium text-card-foreground">{product.name}</p>
              <p className="text-sm text-muted-foreground">{product.sales} وحدة مباعة</p>
            </div>
            <div className="text-right">
              <p className="font-semibold text-card-foreground">ر.س {product.revenue.toLocaleString('ar-SA')}</p>
              <div className="flex items-center justify-end gap-1">
                <TrendingUp className={`h-3 w-3 ${product.growth >= 0 ? "text-success" : "text-destructive"}`} />
                <span className={`text-xs ${product.growth >= 0 ? "text-success" : "text-destructive"}`}>
                  {product.growth > 0 ? "+" : ""}
                  {product.growth}%
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

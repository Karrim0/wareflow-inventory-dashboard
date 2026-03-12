import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import Link from 'next/link'

export default function DemoPage() {
  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-2xl mx-auto">
        <Card className="p-8">
          <h1 className="text-3xl font-bold mb-6">WareFlow - Demo</h1>
          
          <div className="space-y-4">
            <p className="text-muted-foreground">
              اختبر المشروع باستخدام أحد الحسابات التالية:
            </p>

            <div className="space-y-3">
              <div className="border rounded-lg p-4 bg-secondary/50">
                <h3 className="font-semibold mb-2">إدارة | Admin</h3>
                <p className="text-sm">البريد: admin@wareflow.com</p>
                <p className="text-sm">كلمة المرور: password123</p>
              </div>

              <div className="border rounded-lg p-4 bg-secondary/50">
                <h3 className="font-semibold mb-2">أمين الصندوق | Cashier</h3>
                <p className="text-sm">البريد: cashier@wareflow.com</p>
                <p className="text-sm">كلمة المرور: password123</p>
              </div>

              <div className="border rounded-lg p-4 bg-secondary/50">
                <h3 className="font-semibold mb-2">أمين المستودع | Storekeeper</h3>
                <p className="text-sm">البريد: storekeeper@wareflow.com</p>
                <p className="text-sm">كلمة المرور: password123</p>
              </div>
            </div>

            <div className="pt-4">
              <Link href="/auth/login">
                <Button className="w-full">
                  اذهب لصفحة التسجيل | Go to Login
                </Button>
              </Link>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}

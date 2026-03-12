'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
import { Alert } from '@/components/ui/alert'
import { useLanguage } from '@/contexts/language-context'
import { LogIn, AlertCircle } from 'lucide-react'

export function LoginContent() {
  const { t, language } = useLanguage()
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const response = await fetch('/api/v1/auth/login', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      })
      
      if (!response.ok) {
        try {
          const data = await response.json()
          setError(data.message || 'فشل تسجيل الدخول | Login failed')
        } catch {
          setError(`خطأ ${response.status} | Error ${response.status}`)
        }
        return
      }

      const data = await response.json()

      // Save tokens in localStorage and cookies
      if (data.data?.accessToken) {
        localStorage.setItem('accessToken', data.data.accessToken)
        localStorage.setItem('refreshToken', data.data.refreshToken)
        
        // Also set cookies for middleware
        document.cookie = `accessToken=${data.data.accessToken}; path=/; max-age=86400`
        document.cookie = `refreshToken=${data.data.refreshToken}; path=/; max-age=2592000`
        
        // Small delay to ensure cookies are set before redirect
        setTimeout(() => {
          window.location.href = '/'
        }, 100)
      } else {
        setError('بيانات التحقق غير صحيحة | Invalid response data')
      }
    } catch (err: any) {
      setError(
        err?.message || 
        'فشل الاتصال بالخادم | Failed to connect to server'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/10 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-block bg-primary/20 p-4 rounded-lg mb-4">
            <LogIn className="h-8 w-8 text-primary" />
          </div>
          <h1 className="text-3xl font-bold text-foreground mb-2">
            WareFlow
          </h1>
          <p className="text-muted-foreground">
            {t('auth.loginSubtitle')}
          </p>
        </div>

        <Card className="p-6">
          <form onSubmit={handleLogin} className="space-y-4">
            {/* Error Alert */}
            {error && (
              <Alert variant="destructive" className="flex items-center gap-2">
                <AlertCircle className="h-4 w-4" />
                <span>{error}</span>
              </Alert>
            )}

            {/* Email */}
            <div className="space-y-2">
              <label className="text-sm font-medium">
                {t('auth.email')}
              </label>
              <Input
                type="email"
                placeholder="admin@wareflow.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={loading}
              />
            </div>

            {/* Password */}
            <div className="space-y-2">
              <label className="text-sm font-medium">
                {t('auth.password')}
              </label>
              <Input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                disabled={loading}
              />
            </div>

            {/* Remember Me */}
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="remember"
                className="h-4 w-4 rounded border-input"
                disabled={loading}
              />
              <label htmlFor="remember" className="text-sm cursor-pointer">
                {t('auth.rememberMe')}
              </label>
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              className="w-full"
              disabled={loading}
            >
              {loading ? t('auth.loggingIn') : t('auth.login')}
            </Button>
          </form>

          {/* Demo Credentials */}
          <div className="mt-6 p-4 bg-secondary/50 rounded-lg">
            <p className="text-xs font-semibold text-foreground mb-2">
              {t('auth.demoAccount')}
            </p>
            <div className="space-y-2">
              <div>
                <p className="text-xs text-muted-foreground">
                  <strong>إدارة | Admin:</strong>
                </p>
                <p className="text-xs text-muted-foreground">
                  Email: <span className="font-mono text-foreground">admin@wareflow.com</span>
                </p>
                <p className="text-xs text-muted-foreground">
                  Password: <span className="font-mono text-foreground">password123</span>
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">
                  <strong>أمين الصندوق | Cashier:</strong>
                </p>
                <p className="text-xs text-muted-foreground">
                  Email: <span className="font-mono text-foreground">cashier@wareflow.com</span>
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">
                  <strong>أمين المستودع | Storekeeper:</strong>
                </p>
                <p className="text-xs text-muted-foreground">
                  Email: <span className="font-mono text-foreground">storekeeper@wareflow.com</span>
                </p>
              </div>
            </div>
          </div>
        </Card>

        {/* Footer */}
        <div className="mt-6 text-center text-sm text-muted-foreground">
          <p>
            {language === 'ar' ? 
              'جميع الحقوق محفوظة © 2024' : 
              'All Rights Reserved © 2024'
            }
          </p>
        </div>
      </div>
    </div>
  )
}

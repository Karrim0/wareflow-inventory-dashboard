import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'

// Handle unsupported methods
export async function GET() {
  return NextResponse.json(
    { error: 'Method not allowed' },
    { status: 405 }
  )
}

// Validation schema
const loginSchema = z.object({
  email: z.string().email('بريد إلكتروني غير صحيح | Invalid email'),
  password: z.string().min(6, 'كلمة المرور يجب أن تكون 6 أحرف على الأقل | Password must be at least 6 characters'),
})

// Mock users database (for demo - replace with real database)
const MOCK_USERS = [
  {
    id: '1',
    email: 'admin@wareflow.com',
    password: 'password123', // In production, use hashed passwords
    name: 'مدير النظام | Admin',
    role: 'admin',
    permissions: ['all'],
  },
  {
    id: '2',
    email: 'cashier@wareflow.com',
    password: 'password123',
    name: 'أمين الصندوق | Cashier',
    role: 'cashier',
    permissions: ['sales.create', 'payments.record', 'reports.view'],
  },
  {
    id: '3',
    email: 'storekeeper@wareflow.com',
    password: 'password123',
    name: 'أمين المستودع | Storekeeper',
    role: 'storekeeper',
    permissions: ['inventory.manage', 'stock.adjust', 'reports.inventory'],
  },
]

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Validate request
    const validation = loginSchema.safeParse(body)
    if (!validation.success) {
      return NextResponse.json(
        {
          success: false,
          message: 'Validation failed',
          errors: validation.error.flatten().fieldErrors,
        },
        { status: 400 }
      )
    }

    const { email, password } = validation.data

    // Find user (mock - replace with database query)
    const user = MOCK_USERS.find((u) => u.email === email && u.password === password)

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: 'بيانات المستخدم غير صحيحة | Invalid credentials',
        },
        { status: 401 }
      )
    }

    // Generate tokens (mock - use proper JWT in production)
    const accessToken = `jwt_access_${user.id}_${Date.now()}`
    const refreshToken = `jwt_refresh_${user.id}_${Date.now()}`

    // Return response
    const responseData = {
      success: true,
      message: 'Login successful',
      data: {
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
          permissions: user.permissions,
        },
        accessToken,
        refreshToken,
      },
    }

    const response = NextResponse.json(responseData, { status: 200 })

    // Set secure cookies (optional)
    response.cookies.set('accessToken', accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 24 * 60 * 60, // 24 hours
    })

    response.cookies.set('refreshToken', refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 30 * 24 * 60 * 60, // 30 days
    })

    return response
  } catch (error) {
    console.error('Login error:', error)
    return NextResponse.json(
      {
        success: false,
        message: 'خطأ في الخادم | Server error',
      },
      { status: 500 }
    )
  }
}

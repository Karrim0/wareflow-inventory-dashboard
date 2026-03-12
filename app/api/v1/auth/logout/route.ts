import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const response = NextResponse.json(
      {
        success: true,
        message: 'تم تسجيل الخروج بنجاح | Logged out successfully',
      },
      { status: 200 }
    )

    // Clear cookies
    response.cookies.delete('accessToken')
    response.cookies.delete('refreshToken')

    return response
  } catch (error) {
    console.error('Logout error:', error)
    return NextResponse.json(
      {
        success: false,
        message: 'خطأ في الخادم | Server error',
      },
      { status: 500 }
    )
  }
}

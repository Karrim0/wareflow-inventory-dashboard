import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'

// Validation schema
const productSchema = z.object({
  sku: z.string().min(3).max(50),
  name: z.string().min(1).max(255),
  categoryId: z.string().optional(),
  costPrice: z.number().min(0),
  sellingPrice: z.number().min(0),
  taxRate: z.number().min(0).max(100).optional(),
  minStock: z.number().int().min(0).optional(),
  maxStock: z.number().int().min(0).optional(),
})

// Mock products database
const MOCK_PRODUCTS = [
  {
    id: '1',
    sku: 'PRD-001',
    name: 'سكر أبيض | White Sugar',
    categoryId: 'cat-1',
    costPrice: 10,
    sellingPrice: 15,
    taxRate: 5,
    minStock: 10,
    maxStock: 100,
    stock: 45,
    createdAt: new Date(),
  },
  {
    id: '2',
    sku: 'PRD-002',
    name: 'دقيق القمح | Wheat Flour',
    categoryId: 'cat-1',
    costPrice: 8,
    sellingPrice: 12,
    taxRate: 5,
    minStock: 15,
    maxStock: 150,
    stock: 78,
    createdAt: new Date(),
  },
  {
    id: '3',
    sku: 'PRD-003',
    name: 'ملح طعام | Table Salt',
    categoryId: 'cat-2',
    costPrice: 3,
    sellingPrice: 5,
    taxRate: 0,
    minStock: 20,
    maxStock: 200,
    stock: 120,
    createdAt: new Date(),
  },
]

// GET: Fetch all products
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const page = parseInt(searchParams.get('page') || '1', 10)
    const limit = parseInt(searchParams.get('limit') || '20', 10)
    const search = searchParams.get('search') || ''

    // Filter products
    let filtered = MOCK_PRODUCTS
    if (search) {
      filtered = MOCK_PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(search.toLowerCase()) ||
          p.sku.toLowerCase().includes(search.toLowerCase())
      )
    }

    // Pagination
    const total = filtered.length
    const startIndex = (page - 1) * limit
    const endIndex = startIndex + limit
    const products = filtered.slice(startIndex, endIndex)

    return NextResponse.json(
      {
        success: true,
        data: products,
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit),
        },
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('Get products error:', error)
    return NextResponse.json(
      {
        success: false,
        message: 'خطأ في الخادم | Server error',
      },
      { status: 500 }
    )
  }
}

// POST: Create new product
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Validate
    const validation = productSchema.safeParse(body)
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

    // Check for duplicate SKU
    if (MOCK_PRODUCTS.some((p) => p.sku === body.sku)) {
      return NextResponse.json(
        {
          success: false,
          message: 'رمز المنتج موجود بالفعل | SKU already exists',
        },
        { status: 400 }
      )
    }

    // Create product (mock)
    const newProduct = {
      id: String(MOCK_PRODUCTS.length + 1),
      ...validation.data,
      stock: 0,
      createdAt: new Date(),
    }

    MOCK_PRODUCTS.push(newProduct as any)

    return NextResponse.json(
      {
        success: true,
        data: newProduct,
        message: 'تم إنشاء المنتج بنجاح | Product created successfully',
      },
      { status: 201 }
    )
  } catch (error) {
    console.error('Create product error:', error)
    return NextResponse.json(
      {
        success: false,
        message: 'خطأ في الخادم | Server error',
      },
      { status: 500 }
    )
  }
}

// Language support and translations
export type Language = 'ar' | 'en'

export const DEFAULT_LANGUAGE: Language = 'ar'
export const SUPPORTED_LANGUAGES: Record<Language, string> = {
  ar: 'العربية',
  en: 'English',
}

export const getDirection = (lang: Language): 'ltr' | 'rtl' => {
  return lang === 'ar' ? 'rtl' : 'ltr'
}

export const translations = {
  ar: {
    // Authentication
    auth: {
      login: 'تسجيل الدخول',
      loggingIn: 'جاري التسجيل...',
      logout: 'تسجيل الخروج',
      register: 'التسجيل',
      email: 'البريد الإلكتروني',
      password: 'كلمة المرور',
      confirmPassword: 'تأكيد كلمة المرور',
      forgotPassword: 'هل نسيت كلمة المرور؟',
      rememberMe: 'تذكرني',
      demoAccount: 'حساب العرض التوضيحي',
      loginSubtitle: 'نظام إدارة المستودعات والفواتير الكامل',
      loginFailed: 'فشل تسجيل الدخول',
      invalidCredentials: 'بيانات دخول غير صحيحة',
      pleaseLogin: 'يرجى تسجيل الدخول للمتابعة',
    },

    // Navigation
    nav: {
      dashboard: 'لوحة التحكم',
      inventory: 'المخزون',
      sales: 'المبيعات',
      customers: 'العملاء',
      payments: 'الدفعات',
      reports: 'التقارير',
      ocr: 'استخراج الفواتير',
      stores: 'المستودعات',
      settings: 'الإعدادات',
      logout: 'تسجيل خروج',
    },

    // Dashboard
    dashboard: {
      title: 'لوحة التحكم',
      welcome: 'أهلا وسهلا',
      todaysSales: 'مبيعات اليوم',
      monthlySales: 'المبيعات الشهرية',
      totalCustomers: 'إجمالي العملاء',
      lowStockItems: 'العناصر المنخفضة',
      vsYesterday: 'مقارنة بأمس',
      vsLastMonth: 'مقارنة بالشهر الماضي',
      newThisMonth: 'جديد هذا الشهر',
      fromLastWeek: 'من الأسبوع الماضي',
      recentInvoices: 'الفواتير الأخيرة',
      topProducts: 'أفضل المنتجات',
      lowStockAlerts: 'تنبيهات المخزون المنخفض',
      overdueCollections: 'الفواتير المتأخرة',
    },

    // Inventory
    inventory: {
  title: 'المخزون',
  products: 'المنتجات',
  categories: 'الفئات',
  stock: 'مستويات المخزون',
  movements: 'حركات المخزون',
  addProduct: 'إضافة منتج',
  editProduct: 'تعديل منتج',
  deleteProduct: 'حذف منتج',
  productName: 'اسم المنتج',
  sku: 'رمز المنتج',
  barcode: 'الباركود',
  category: 'الفئة',
  costPrice: 'سعر التكلفة',
  sellingPrice: 'سعر البيع',
  currentStock: 'المخزون',
  minStock: 'الحد الأدنى',
  maxStock: 'الحد الأقصى',
  actions: 'الإجراءات',
  search: 'بحث',
  noResults: 'لا توجد نتائج',
  loading: 'جاري التحميل...',
},

    // Sales
    sales: {
      title: 'المبيعات',
      invoices: 'الفواتير',
      pos: 'نقطة البيع',
      createInvoice: 'إنشاء فاتورة',
      invoiceNumber: 'رقم الفاتورة',
      invoiceDate: 'تاريخ الفاتورة',
      dueDate: 'تاريخ الاستحقاق',
      customer: 'العميل',
      items: 'العناصر',
      quantity: 'الكمية',
      unitPrice: 'السعر',
      total: 'الإجمالي',
      subtotal: 'المجموع الفرعي',
      discount: 'الخصم',
      tax: 'الضريبة',
      paymentType: 'نوع الدفع',
      cash: 'نقد',
      credit: 'أجل',
      status: 'الحالة',
      draft: 'مسودة',
      confirmed: 'مؤكدة',
      paid: 'مدفوعة',
      pending: 'قيد الانتظار',
    },

    // Customers
    customers: {
      title: 'العملاء',
      addCustomer: 'إضافة عميل',
      editCustomer: 'تعديل عميل',
      customerName: 'اسم العميل',
      email: 'البريد الإلكتروني',
      phone: 'الهاتف',
      address: 'العنوان',
      creditLimit: 'حد الائتمان',
      currentBalance: 'الرصيد الحالي',
      invoices: 'الفواتير',
      payments: 'الدفعات',
      transactions: 'المعاملات',
      statement: 'الكشف الحسابي',
    },

    // Payments
    payments: {
      title: 'الدفعات',
      recordPayment: 'تسجيل دفعة',
      paymentMethod: 'طريقة الدفع',
      amount: 'المبلغ',
      paymentDate: 'تاريخ الدفعة',
      reference: 'رقم المرجع',
      allocateToInvoices: 'تخصيص للفواتير',
      autoAllocate: 'تخصيص تلقائي',
      manualAllocate: 'تخصيص يدوي',
      fifo: 'الأقدم أولاً',
    },

    // Reports
    reports: {
      title: 'التقارير',
      sales: 'تقرير المبيعات',
      inventory: 'تقرير المخزون',
      customers: 'تقرير العملاء',
      aging: 'تقرير الاستحقاق',
      profitLoss: 'تقرير الربح والخسارة',
      generate: 'إنشاء التقرير',
      export: 'تصدير',
      exportPDF: 'تصدير PDF',
      exportExcel: 'تصدير Excel',
    },

    // OCR
    ocr: {
      title: 'استخراج الفواتير بالذكاء الاصطناعي',
      uploadImage: 'رفع صورة فاتورة',
      dragDrop: 'اسحب الصورة هنا أو انقر للتحميل',
      extracting: 'جاري الاستخراج...',
      extractionComplete: 'تم الاستخراج بنجاح',
      confidence: 'درجة الثقة',
      review: 'مراجعة والتعديل',
      import: 'استيراد كفاتورة',
      history: 'سجل الاستخراج',
    },

    // Common
    common: {
      save: 'حفظ',
      cancel: 'إلغاء',
      delete: 'حذف',
      edit: 'تعديل',
      add: 'إضافة',
      view: 'عرض',
      back: 'رجوع',
      confirm: 'تأكيد',
      success: 'نجح',
      error: 'خطأ',
      warning: 'تحذير',
      info: 'معلومات',
      loading: 'جاري التحميل...',
      noData: 'لا توجد بيانات',
      confirmDelete: 'هل أنت متأكد من الحذف؟',
      selectLanguage: 'اختر اللغة',
    },

    // Stores
    stores: {
      title: 'المستودعات',
      storeName: 'اسم المستودع',
      storeCode: 'رمز المستودع',
      address: 'العنوان',
      manager: 'المدير',
      inventory: 'المخزون',
    },
  },

  en: {
    // Authentication
    auth: {
      login: 'Login',
      loggingIn: 'Logging in...',
      logout: 'Logout',
      register: 'Register',
      email: 'Email',
      password: 'Password',
      confirmPassword: 'Confirm Password',
      forgotPassword: 'Forgot Password?',
      rememberMe: 'Remember me',
      demoAccount: 'Demo Account',
      loginSubtitle: 'Complete Warehouse Management System',
      loginFailed: 'Login failed',
      invalidCredentials: 'Invalid credentials',
      pleaseLogin: 'Please login to continue',
    },

    // Navigation
    nav: {
      dashboard: 'Dashboard',
      inventory: 'Inventory',
      sales: 'Sales',
      customers: 'Customers',
      payments: 'Payments',
      reports: 'Reports',
      ocr: 'Invoice OCR',
      stores: 'Stores',
      settings: 'Settings',
      logout: 'Logout',
    },

    // Dashboard
    dashboard: {
      title: 'Dashboard',
      welcome: 'Welcome back',
      todaysSales: "Today's Sales",
      monthlySales: 'Monthly Sales',
      totalCustomers: 'Total Customers',
      lowStockItems: 'Low Stock Items',
      vsYesterday: 'vs yesterday',
      vsLastMonth: 'vs last month',
      newThisMonth: 'new this month',
      fromLastWeek: 'from last week',
      recentInvoices: 'Recent Invoices',
      topProducts: 'Top Products',
      lowStockAlerts: 'Low Stock Alerts',
      overdueCollections: 'Overdue Collections',
    },

    // Inventory
inventory: {
  title: 'Inventory',
  products: 'Products',
  categories: 'Categories',
  stock: 'Stock Levels',
  movements: 'Stock Movements',
  addProduct: 'Add Product',
  editProduct: 'Edit Product',
  deleteProduct: 'Delete Product',
  productName: 'Product Name',
  sku: 'SKU',
  barcode: 'Barcode',
  category: 'Category',
  costPrice: 'Cost Price',
  sellingPrice: 'Selling Price',
  currentStock: 'Stock',
  minStock: 'Min Stock',
  maxStock: 'Max Stock',
  actions: 'Actions',
  search: 'Search',
  noResults: 'No results found',
  loading: 'Loading...',
},

    // Sales
    sales: {
      title: 'Sales',
      invoices: 'Invoices',
      pos: 'Point of Sale',
      createInvoice: 'Create Invoice',
      invoiceNumber: 'Invoice #',
      invoiceDate: 'Invoice Date',
      dueDate: 'Due Date',
      customer: 'Customer',
      items: 'Items',
      quantity: 'Qty',
      unitPrice: 'Unit Price',
      total: 'Total',
      subtotal: 'Subtotal',
      discount: 'Discount',
      tax: 'Tax',
      paymentType: 'Payment Type',
      cash: 'Cash',
      credit: 'Credit',
      status: 'Status',
      draft: 'Draft',
      confirmed: 'Confirmed',
      paid: 'Paid',
      pending: 'Pending',
    },

    // Customers
    customers: {
      title: 'Customers',
      addCustomer: 'Add Customer',
      editCustomer: 'Edit Customer',
      customerName: 'Customer Name',
      email: 'Email',
      phone: 'Phone',
      address: 'Address',
      creditLimit: 'Credit Limit',
      currentBalance: 'Current Balance',
      invoices: 'Invoices',
      payments: 'Payments',
      transactions: 'Transactions',
      statement: 'Statement',
    },

    // Payments
    payments: {
      title: 'Payments',
      recordPayment: 'Record Payment',
      paymentMethod: 'Payment Method',
      amount: 'Amount',
      paymentDate: 'Payment Date',
      reference: 'Reference',
      allocateToInvoices: 'Allocate to Invoices',
      autoAllocate: 'Auto Allocate',
      manualAllocate: 'Manual Allocate',
      fifo: 'FIFO (Oldest First)',
    },

    // Reports
    reports: {
      title: 'Reports',
      sales: 'Sales Report',
      inventory: 'Inventory Report',
      customers: 'Customer Report',
      aging: 'Aging Report',
      profitLoss: 'Profit & Loss',
      generate: 'Generate Report',
      export: 'Export',
      exportPDF: 'Export as PDF',
      exportExcel: 'Export as Excel',
    },

    // OCR
    ocr: {
      title: 'AI Invoice Extraction',
      uploadImage: 'Upload Invoice Image',
      dragDrop: 'Drag image here or click to upload',
      extracting: 'Extracting...',
      extractionComplete: 'Extraction Complete',
      confidence: 'Confidence',
      review: 'Review & Edit',
      import: 'Import as Invoice',
      history: 'Extraction History',
    },

    // Common
    common: {
      save: 'Save',
      cancel: 'Cancel',
      delete: 'Delete',
      edit: 'Edit',
      add: 'Add',
      view: 'View',
      back: 'Back',
      confirm: 'Confirm',
      success: 'Success',
      error: 'Error',
      warning: 'Warning',
      info: 'Info',
      loading: 'Loading...',
      noData: 'No data available',
      confirmDelete: 'Are you sure you want to delete?',
      selectLanguage: 'Select Language',
    },

    // Stores
    stores: {
      title: 'Stores',
      storeName: 'Store Name',
      storeCode: 'Store Code',
      address: 'Address',
      manager: 'Manager',
      inventory: 'Inventory',
    },
  },
}

export const t = (lang: Language, key: string): string => {
  const keys = key.split('.')
  let value: any = translations[lang]

  for (const k of keys) {
    value = value?.[k]
  }

  return value || key
}

# دليل الإعداد الشامل | Complete Setup Guide

## جدول المحتويات | Table of Contents
- [البيئة المحلية | Local Development](#البيئة-المحلية--local-development)
- [Docker Setup](#docker-setup)
- [قاعدة البيانات | Database](#قاعدة-البيانات--database)
- [متغيرات البيئة | Environment Variables](#متغيرات-البيئة--environment-variables)
- [خطوات التشغيل | Running Steps](#خطوات-التشغيل--running-steps)

---

## البيئة المحلية | Local Development

### المتطلبات | Prerequisites

```
✓ Node.js 18+ (LTS recommended)
✓ npm 9+ or yarn 3+
✓ Git
✓ Docker & Docker Compose (اختياري | optional)
```

### التثبيت الأول | First Time Setup

#### 1. نسخ المشروع | Clone Repository
```bash
git clone https://github.com/yourusername/warehouse-management.git
cd warehouse-management
```

#### 2. تثبيت المكتبات | Install Dependencies
```bash
npm install
# or
yarn install
```

#### 3. إعداد البيئة | Setup Environment
```bash
# نسخ ملف المثال | Copy example file
cp .env.example .env.local

# تعديل القيم | Edit the file
nano .env.local  # or your preferred editor
```

#### 4. إعداد قاعدة البيانات | Setup Database

##### الخيار 1: Docker (الأفضل | Recommended)
```bash
# بدء الخدمات | Start services
docker-compose up -d

# التحقق | Verify
docker ps
```

##### الخيار 2: PostgreSQL محلي | Local PostgreSQL
```bash
# على macOS مع Homebrew
brew install postgresql@15
brew services start postgresql@15

# إنشاء قاعدة البيانات | Create database
createdb warehouse_db
```

#### 5. تطبيق الهجرات | Apply Migrations
```bash
npm run db:migrate
# or
npm run db:seed  # (includes sample data)
```

---

## Docker Setup

### الملفات المطلوبة | Required Files

✓ `Dockerfile` - صورة التطبيق | Application image
✓ `docker-compose.yml` - تنسيق الخدمات | Services orchestration
✓ `.dockerignore` - ملفات مستثناة | Excluded files

### الأوامر | Commands

```bash
# بناء الصور | Build images
docker-compose build

# بدء الخدمات | Start services
docker-compose up -d

# عرض السجلات | View logs
docker-compose logs -f

# إيقاف الخدمات | Stop services
docker-compose down

# تنظيف الحجوم | Clean volumes
docker-compose down -v
```

---

## قاعدة البيانات | Database

### اتصال PostgreSQL | PostgreSQL Connection

```
Host: localhost
Port: 5432
User: postgres
Password: postgres
Database: warehouse_db
```

### النسخة الاحتياطية | Backup & Restore

```bash
# النسخ الاحتياطي | Backup
pg_dump -U postgres warehouse_db > backup.sql

# الاستعادة | Restore
psql -U postgres warehouse_db < backup.sql
```

### أدوات إدارة قاعدة البيانات | Database Tools

#### pgAdmin (Web UI)
```
URL: http://localhost:5050
User: admin@admin.com
Password: admin
```

---

## متغيرات البيئة | Environment Variables

### ملف .env.local

```env
# تطوير | Development
NODE_ENV=development
DEBUG=true

# API Configuration
NEXT_PUBLIC_API_URL=http://localhost:3000/api
API_BASE_URL=http://localhost:3000/api

# Database
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/warehouse_db

# JWT
JWT_SECRET=your-super-secret-key-change-in-production
JWT_EXPIRATION=7d

# OpenAI (for OCR)
OPENAI_API_KEY=sk-your-key-here

# Optional Services
SENDGRID_API_KEY=SG.your-key-here
AWS_ACCESS_KEY_ID=your-key
AWS_SECRET_ACCESS_KEY=your-secret
AWS_REGION=us-east-1
```

### ملف .env.production

```env
NODE_ENV=production
DEBUG=false

NEXT_PUBLIC_API_URL=https://api.wareflow.com/api
API_BASE_URL=https://api.wareflow.com/api

DATABASE_URL=postgresql://user:password@prod-db:5432/warehouse_db

JWT_SECRET=generate-a-strong-secret-key
JWT_EXPIRATION=7d

OPENAI_API_KEY=sk-your-production-key
```

---

## خطوات التشغيل | Running Steps

### التطوير | Development Mode

```bash
# تشغيل السيرفر | Start dev server
npm run dev

# سيكون متاحاً على | Available at
# http://localhost:3000
```

### الإنتاج | Production Mode

#### المرحلة 1: البناء | Build
```bash
npm run build
```

#### المرحلة 2: التشغيل | Start
```bash
npm run start
```

#### المرحلة 3: التحقق | Verify
```bash
curl http://localhost:3000
```

---

## التحقق من التثبيت | Verify Installation

### 1. فحص المتطلبات | Check Requirements
```bash
node --version      # Should be 18+
npm --version       # Should be 9+
docker --version    # Should exist
git --version       # Should exist
```

### 2. التحقق من المكتبات | Check Dependencies
```bash
npm list            # No errors should appear
```

### 3. اختبار قاعدة البيانات | Test Database
```bash
npm run db:check    # Should show connection OK
```

### 4. فتح التطبيق | Open Application
```
http://localhost:3000
```

يجب أن ترى:
- شاشة Dashboard بالعربية/الإنجليزية
- أيقونة مبدل اللغة في الـ Header
- Sidebar Navigation
- Dark theme

---

## استكشاف الأخطاء | Troubleshooting

### المشكلة 1: Error "Cannot find module"
**الحل:**
```bash
rm -rf node_modules package-lock.json
npm install
```

### المشكلة 2: Database connection failed
**الحل:**
```bash
# تحقق من running containers
docker ps

# تحقق من متغيرات البيئة
cat .env.local | grep DATABASE_URL

# أعد تشغيل Docker
docker-compose restart postgres
```

### المشكلة 3: Port 3000 already in use
**الحل:**
```bash
# على macOS/Linux
sudo lsof -i :3000
kill -9 <PID>

# أو استخدم منفذ آخر
PORT=3001 npm run dev
```

### المشكلة 4: Language switcher not working
**الحل:**
- تأكد من أن `LanguageProvider` موجود في `app/layout.tsx`
- امسح الـ localStorage: `localStorage.clear()`
- أعد تحميل الصفحة

---

## نصائح مفيدة | Useful Tips

### 1. سريعة التطوير | Development Speed

```bash
# استخدم fast refresh
npm run dev --turbo

# راقب ملفات TypeScript
npm run type-check -- --watch
```

### 2. قاعدة البيانات | Database

```bash
# اعرض السجلات | View logs
docker-compose logs postgres

# دخول بيئة PostgreSQL | Enter PostgreSQL shell
docker-compose exec postgres psql -U postgres -d warehouse_db
```

### 3. التصحيح | Debugging

```bash
# تفعيل debug mode
DEBUG=* npm run dev

# استخدم Chrome DevTools
# في المتصفح: DevTools > Sources
```

---

## الخطوات التالية | Next Steps

بعد الإعداد الناجح:

1. ✅ جرّب الـ Dashboard
2. ✅ غيّر اللغة (AR/EN)
3. ✅ اختبر التنقل
4. ✅ تحقق من الاستجابة
5. ✅ اقرأ دليل المساهمة

---

## المساعدة | Support

إذا واجهت مشكلة:
1. تحقق من السجلات | Check logs: `docker-compose logs`
2. ابحث عن Issue | Search GitHub Issues
3. أنشئ Issue جديد | Create new Issue
4. تواصل مع الفريق | Contact team

---

**نجح التثبيت! | Installation Complete! 🎉**

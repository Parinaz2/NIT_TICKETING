# NIT_TICKETING – Frontend

رابط کاربری اولیه سامانه تیکتینگ با React، Vite و Tailwind CSS. رابط به صورت فارسی و RTL طراحی شده و برای موبایل، تبلت و دسکتاپ واکنش گرا است.

## پیش نیاز
- Node.js نسخه 20 یا بالاتر
- npm

## اجرا

```bash
npm install
cp .env.example .env
npm run dev
```

سپس آدرس نمایش داده شده توسط Vite (معمولا http://localhost:5173) را باز کنید.

## پیش نمایش صفحات

در فایل `.env` مقدار `VITE_UI_PREVIEW=true` را قرار دهید. برای مشاهده صفحات نقش ها:

- دانشجو: `http://localhost:5173/student?preview=STUDENT`
- کارشناس: `http://localhost:5173/expert?preview=EXPERT`
- مدیر: `http://localhost:5173/admin?preview=ADMIN`

حالت Preview فقط برای بررسی ظاهر و مسیرهای رابط کاربری است؛ داده ساختگی تیکت نمایش نمی دهد و جایگزین احراز هویت یا API واقعی نیست.

## اتصال به Backend

در `.env` مقدار `VITE_API_BASE_URL` را روی آدرس واقعی Backend تنظیم کنید. در `src/services/api.js` مسیرهای API به صورت متمرکز تعریف شده اند.

**مهم:** فایل Backend ارسالی شامل Schema و Migrationهای Prisma و مستندات است؛ اما کدهای Express، Routeها و قرارداد API در آن وجود ندارد. بنابراین مسیرهای `/auth/login`، `/auth/register`، `/auth/me`، `/tickets`، `/categories` و مسیر ارسال اطلاعات تکمیلی، پیشنهاد اولیه هستند و باید با همکار Backend تطبیق داده شوند. تا قبل از این تطبیق، اتصال واقعی تایید نشده است.

## ساختار پوشه ها

```text
src/
├── app/          # مسیریابی و کنترل دسترسی رابط
├── context/      # وضعیت نشست کاربر در Frontend
├── layouts/     # قالب احراز هویت و پنل نقش ها
├── features/    # قابلیت های هر نقش
│   ├── auth/
│   ├── student/
│   ├── expert/
│   └── admin/
├── services/    # ارتباط HTTP با Backend
└── shared/      # کامپوننت های مشترک
```

## نکته امنیتی
کنترل دسترسی سمت Frontend صرفا برای تجربه کاربری است. تمام مجوزها و نقش ها باید در Backend نیز اعتبارسنجی شوند. توکن در این نسخه فقط در حافظه نگهداری می شود؛ روش نهایی نشست باید با پیاده سازی JWT همکار Backend هماهنگ شود. استفاده از Cookie با ویژگی HttpOnly در صورت پشتیبانی Backend، گزینه مناسب تری برای نگهداری امن نشست است.

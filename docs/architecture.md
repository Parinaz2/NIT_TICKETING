# System Architecture

## 1. Architecture Style

The NIT Ticketing System uses Layered Architecture.

The system is divided into three main parts:

- Presentation Layer (Frontend)
- Application Layer (Backend)
- Data Layer (Database)

## 2. Technology Stack

- Frontend: React
- Styling: Tailwind CSS
- Backend: Node.js and Express.js
- Database: PostgreSQL
- ORM: Prisma
- Authentication: JWT

## 3. Backend Layers

The backend follows a layered structure:

- Routes: Define API endpoints.
- Controllers: Receive requests and send responses.
- Services: Handle business logic.
- Repositories: Manage database operations.

## 4. Architecture Diagram

```mermaid
flowchart TD
    A[User] --> B[React Frontend]
    B --> C[Express API]

    subgraph Backend - Layered Architecture
        C --> D[Routes]
        D --> E[Controllers]
        E --> F[Services]
        F --> G[Repositories]
    end

    G --> H[Prisma ORM]
    H --> I[(PostgreSQL Database)]
```

## 5. Reason for Choosing Layered Architecture

Layered Architecture was selected for the NIT Ticketing System for the following reasons:

- Separation of Responsibilities: Each layer has a specific responsibility.
- Maintainability: Changes in one layer can be made with less impact on other layers.
- Simplicity: The architecture is easy to understand and suitable for the project.
- Scalability: New features can be added more easily in the future.

This architecture helps keep the backend organized, understandable, and maintainable.    

ما معماری لایه‌ای رو انتخاب کردیم چون پروژه ما چند بخش با وظایف متفاوت داره. با این معماری، هر بخش مسئولیت مشخصی داره:

- Routes: مسیرهای دریافت درخواست‌ها رو مشخص می‌کنه.
- Controllers: درخواست دریافتی رو مدیریت می‌کنه و پاسخ مناسب رو برمی‌گردونه.
- Services: منطق اصلی پروژه، مثل ثبت درخواست و بررسی نقش کاربران، رو اجرا می‌کنه.
- Repositories: عملیات مربوط به دریافت و ذخیره اطلاعات در دیتابیس رو انجام می‌ده.

این جداسازی باعث می‌شه کدهای پروژه مرتب‌تر باشن، تغییر و رفع اشکال راحت‌تر انجام بشه و در آینده بتونیم قابلیت‌های جدیدی به سامانه اضافه کنیم.
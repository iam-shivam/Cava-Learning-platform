# Immigration Learning & Webinar Platform (Cava) - System Architecture & Implementation Plan

Welcome to the comprehensive blueprint for **Cava**, an enterprise-grade, high-performance, and secure SaaS platform designed for immigration learning and webinars. This document serves as the Product Requirement Document (PRD), Technical Specification, System Architecture, and Implementation Plan for the entire platform.

---

## 1. Product Requirement Document (PRD)

### 1.1 Executive Summary
Cava is a specialized SaaS platform designed to streamline immigration learning, consulting, and webinars. It connects prospective immigrants (users) with seasoned experts/consultants (admins/instructors) through dynamic, self-paced courses, live interactive webinars, progress tracking, and structured support pipelines. The platform is designed to scale to **50,000+ active users**, providing high-speed video streaming, reliable global webinar scheduling, and highly secure payment systems.

### 1.2 User Personas & Core Workflows
1. **Prospective Immigrant (End User)**: Searches, purchases, and studies specialized immigration courses (e.g., Express Entry, IELTS preparation, PNP pathways). Registers and attends live webinars, raises support tickets for customized counseling, downloads tax-compliant invoices, and receives status alerts via email and WhatsApp.
2. **Administrator / Consultant (Admin User)**: Manages users, leads, courses, webinars, transactions, installments, refund requests, support tickets, and direct email/WhatsApp marketing campaigns. Accesses aggregate and real-time revenue and enrollment analytics.

### 1.3 Scope of Deliverables & Requirements
* **Public Pages**: Modern, fully responsive, fast-loading, SEO-optimized landing pages.
* **User Dashboard**: Highly premium progress tracking, personalized alerts, direct course continuation, live webinar integrations.
* **Admin CRM & LMS**: Full administration tools for complete content, financial, and user management.
* **Notifications**: Automated trigger-based transactional emails and WhatsApp alerts.

---

## 2. System Architecture Diagram

Cava utilizes a modern decoupled frontend-backend architecture with high scalability, database separation, and dedicated third-party integrations for key business workflows.

```mermaid
graph TD
    %% Clients
    subgraph Clients ["Client Applications"]
        FE[React & Vite Web App]
        AdminFE[Admin Panel - MUI]
    end

    %% Gateway & CDN
    subgraph CDN_Layer ["Edge Delivery & CDN"]
        CF[Cloudflare CDN & WAF]
    end

    %% Web Application Server
    subgraph Backend_Layer ["NestJS Backend Application"]
        ApiG[NestJS API Gateway & Router]
        AuthSvc[Auth & RBAC Guards]
        CourseSvc[LMS & Progress Service]
        WebinarSvc[Webinar & Zoom Integration]
        PaymentSvc[Razorpay Payment Service]
        LeadSvc[CRM / Lead Pipeline Service]
        SupportSvc[Support Ticket Service]
        MktgSvc[Marketing & Campiagn Service]
    end

    %% Storage Layer
    subgraph Storage_Layer ["Data & Storage Layer"]
        DB[(PostgreSQL Database)]
        Cache[(Redis Cache Server)]
    end

    %% Third-party APIs
    subgraph External_Services ["External Cloud Services"]
        Cloudinary[(Cloudinary Video/Image CDN)]
        Razorpay[Razorpay Payment API]
        Zoom[Zoom API SDK]
        SendGrid[Nodemailer / SMTP Server]
        WhatsApp[WhatsApp Business API]
    end

    %% Connections
    FE --> CF
    AdminFE --> CF
    CF --> ApiG
    
    ApiG --> AuthSvc
    ApiG --> CourseSvc
    ApiG --> WebinarSvc
    ApiG --> PaymentSvc
    ApiG --> LeadSvc
    ApiG --> SupportSvc
    ApiG --> MktgSvc

    Backend_Layer --> DB
    Backend_Layer --> Cache
    
    %% Service Integrations
    CourseSvc --> Cloudinary
    PaymentSvc --> Razorpay
    WebinarSvc --> Zoom
    MktgSvc --> SendGrid
    MktgSvc --> WhatsApp
```

---

## 3. Database Design

We employ a normalized, indexed PostgreSQL relational database schema optimized for write integrity and read performance under load.

### Schema Fields and Types

#### `users` Table
| Column Name | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | `UUID` | Primary Key, default `gen_random_uuid()` | Unique identifier |
| `email` | `VARCHAR(255)` | Unique, Not Null, Indexed | User email address |
| `password_hash` | `VARCHAR(255)` | Not Null | Hashed password |
| `first_name` | `VARCHAR(100)` | Not Null | User's first name |
| `last_name` | `VARCHAR(100)` | Not Null | User's last name |
| `phone_number` | `VARCHAR(20)` | Unique, Nullable | International format phone |
| `role` | `ENUM('user', 'admin', 'consultant')` | Default `'user'` | Role-based access control |
| `is_verified` | `BOOLEAN` | Default `false` | Email verification status |
| `refresh_token_hash`| `VARCHAR(255)`| Nullable | Encrypted refresh token |
| `created_at` | `TIMESTAMP` | Default `NOW()` | Creation date |
| `updated_at` | `TIMESTAMP` | Default `NOW()` | Last modification date |

#### `courses` Table
| Column Name | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | `UUID` | Primary Key, default `gen_random_uuid()` | Unique identifier |
| `title` | `VARCHAR(255)` | Not Null, Indexed | Course title |
| `slug` | `VARCHAR(255)` | Unique, Not Null, Indexed | URL friendly slug |
| `description` | `TEXT` | Nullable | Detailed description |
| `thumbnail_url` | `VARCHAR(512)` | Nullable | Cloudinary asset link |
| `price` | `DECIMAL(10,2)` | Not Null, Default `0.00` | Course purchase price |
| `is_published` | `BOOLEAN` | Default `false` | Visibility status |
| `category` | `VARCHAR(100)` | Not Null, Indexed | e.g. IELTS, Express Entry |
| `created_at` | `TIMESTAMP` | Default `NOW()` | Creation date |
| `updated_at` | `TIMESTAMP` | Default `NOW()` | Last modification date |

#### `course_sections` Table
| Column Name | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | `UUID` | Primary Key | Section Identifier |
| `course_id` | `UUID` | Foreign Key -> `courses(id)` ON DELETE CASCADE | Parent course |
| `title` | `VARCHAR(255)` | Not Null | Section name |
| `sort_order` | `INT` | Not Null, Default `0` | Order of section in course |
| `created_at` | `TIMESTAMP` | Default `NOW()` | Creation date |

#### `lessons` Table
| Column Name | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | `UUID` | Primary Key | Lesson identifier |
| `section_id` | `UUID` | Foreign Key -> `course_sections(id)` ON DELETE CASCADE | Parent section |
| `title` | `VARCHAR(255)` | Not Null | Lesson title |
| `video_url` | `VARCHAR(512)` | Nullable | Cloudinary video file secure URL |
| `video_duration` | `INT` | Default `0` | Duration in seconds |
| `content` | `TEXT` | Nullable | Rich text text/attachments info |
| `sort_order` | `INT` | Not Null, Default `0` | Sequence of lesson |
| `is_previewable` | `BOOLEAN` | Default `false` | Accessible without buying |

#### `enrollments` Table
| Column Name | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | `UUID` | Primary Key | Enrollment identifier |
| `user_id` | `UUID` | Foreign Key -> `users(id)` ON DELETE CASCADE | Student ID |
| `course_id` | `UUID` | Foreign Key -> `courses(id)` ON DELETE CASCADE | Purchased course ID |
| `enrolled_at` | `TIMESTAMP` | Default `NOW()` | Enrollment date |
| `progress_percentage`| `DECIMAL(5,2)` | Default `0.00` | Real-time computed progress |

#### `lesson_progress` Table
| Column Name | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | `UUID` | Primary Key | Progress identifier |
| `user_id` | `UUID` | Foreign Key -> `users(id)` ON DELETE CASCADE | Student ID |
| `lesson_id` | `UUID` | Foreign Key -> `lessons(id)` ON DELETE CASCADE | Lesson ID |
| `is_completed` | `BOOLEAN` | Default `false` | Completion status |
| `watch_time` | `INT` | Default `0` | Seconds watched so far |
| `updated_at` | `TIMESTAMP` | Default `NOW()` | Last active watch time |

#### `webinars` Table
| Column Name | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | `UUID` | Primary Key | Webinar ID |
| `title` | `VARCHAR(255)` | Not Null | Event title |
| `description` | `TEXT` | Nullable | Description of agenda |
| `zoom_meeting_id` | `VARCHAR(100)` | Unique, Nullable | Remote API reference ID |
| `zoom_join_url` | `VARCHAR(512)` | Nullable | Private link to entry |
| `start_time` | `TIMESTAMP` | Not Null, Indexed | Date/time of schedule |
| `duration` | `INT` | Not Null | Duration in minutes |
| `price` | `DECIMAL(10,2)` | Default `0.00` | Free vs Paid entrance |
| `instructor_name` | `VARCHAR(255)` | Not Null | Webinar conductor |

#### `webinar_registrations` Table
| Column Name | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | `UUID` | Primary Key | Registration ID |
| `webinar_id` | `UUID` | Foreign Key -> `webinars(id)` | Registered webinar |
| `user_id` | `UUID` | Foreign Key -> `users(id)` | Registered user |
| `registered_at` | `TIMESTAMP` | Default `NOW()` | Stamp |
| `attended` | `BOOLEAN` | Default `false` | Post-webinar check |

#### `payments` Table
| Column Name | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | `UUID` | Primary Key | Internal payment transaction ID |
| `user_id` | `UUID` | Foreign Key -> `users(id)` | Buyer reference |
| `course_id` | `UUID` | Foreign Key -> `courses(id)` (Nullable) | Target Course |
| `webinar_id` | `UUID` | Foreign Key -> `webinars(id)` (Nullable) | Target Webinar |
| `razorpay_order_id` | `VARCHAR(255)` | Unique, Not Null | Payment processing order ID |
| `razorpay_payment_id`| `VARCHAR(255)` | Unique, Nullable | Payment receipt ID |
| `amount` | `DECIMAL(10,2)` | Not Null | Total transaction amount |
| `currency` | `VARCHAR(3)` | Default `'INR'` | Standard currency ISO |
| `status` | `ENUM('pending', 'completed', 'failed', 'refunded')` | Default `'pending'` | Processing state |
| `created_at` | `TIMESTAMP` | Default `NOW()` | Transaction initialization |

---

## 4. Entity-Relationship (ER) Diagram

A representation of relationships between course analytics, payment structures, and core user records.

```mermaid
erDiagram
    USERS ||--o{ ENROLLMENTS : has
    USERS ||--o{ LESSON_PROGRESS : tracks
    USERS ||--o{ WEBINAR_REGISTRATIONS : registers
    USERS ||--o{ PAYMENTS : initiates
    
    COURSES ||--o{ ENROLLMENTS : dynamic
    COURSES ||--o{ COURSE_SECTIONS : contains
    COURSE_SECTIONS ||--o{ LESSONS : holds
    LESSONS ||--o{ LESSON_PROGRESS : registers
    
    WEBINARS ||--o{ WEBINAR_REGISTRATIONS : hosts
    WEBINARS ||--o{ PAYMENTS : generates
    COURSES ||--o{ PAYMENTS : generates
```

---

## 5. API Design (RESTful REST API Schema)

All APIs run under high-speed compression (`gzip`), rate-limited constraints, global prefix `/api/v1/`, and structured JSON formats.

### Authentication Endpoints
* **`POST /api/v1/auth/register`**: Registers a new student account.
* **`POST /api/v1/auth/login`**: Authenticates, issues short-lived JWT Access Token (15m) and secure HttpOnly Refresh Token (7d).
* **`POST /api/v1/auth/refresh`**: Generates a new access token using secure HttpOnly cookies.
* **`POST /api/v1/auth/logout`**: Invalidates dynamic refresh token signatures.

### Course and Learning Analytics Endpoints
* **`GET /api/v1/courses`**: Lists published courses with search, filters (`category`, `price_range`), and cursor-based pagination.
* **`GET /api/v1/courses/:slug`**: Retrieves full course schema, sections, lessons count, previews, and user enrollment status.
* **`GET /api/v1/courses/:id/lessons/:lessonId`**: Fetches private lesson details (Cloudinary stream link) with authorization validation.
* **`POST /api/v1/courses/:id/progress/:lessonId`**: Submits watch time coordinates and updates student completion matrix.

### Live Webinar Integration Endpoints
* **`GET /api/v1/webinars`**: Aggregates all upcoming and historical web sessions.
* **`POST /api/v1/webinars/:id/register`**: Validates prerequisites, issues Zoom access credentials, and records entries.

### Payment & Order Gateway Endpoints
* **`POST /api/v1/payments/create-order`**: Initializes Razorpay SDK endpoints, stores references locally.
* **`POST /api/v1/payments/verify-signature`**: Webhook or direct endpoint evaluating transaction HMAC-SHA256 checksums from Razorpay.

---

## 6. Frontend Architecture

Cava utilizes React with Vite, customized with Material UI and fully typed under TypeScript for safe components orchestration.

* **Asset Bundling**: Vite handles module splitting, tree-shaking, and minification.
* **Data Fetching & Synchronous Caching**: **React Query (TanStack)** handles server caching, query invalidations, optimistic queries, and infinite scrolls.
* **Global Store & Action Dispatcher**: **Redux Toolkit (RTK)** manages long-lived local states (UI themes, session caching, and user navigation metrics).
* **High-integrity Forms & Form Validation**: **React Hook Form** paired with **Zod Schemas** enforces strict runtime UI fields checking before making API requests.

---

## 7. Backend Architecture

The server acts as a structured NestJS application configured for strict modular organization.

* **Database Layer**: **PostgreSQL** mapping is driven by **TypeORM** for robust database migrations, transaction isolation, and high-performance querying.
* **Identity Guarding (RBAC)**: Custom NestJS Guards (`JwtAuthGuard`, `RolesGuard`) decode standard Bearer tokens and enforce permission validation.
* **Middleware Integrity**: Express server middleware stack features:
  * **Helmet**: Secure HTTP header configuration.
  * **CORS**: Domain matching and whitelist restrictions.
  * **Rate Limiting**: Standard endpoints capped to a max of 100 requests per 15 minutes.

---

## 8. Target Folder Structure

A standardized monorepo structure guarantees easy deployment, isolated automated unit and integration tests, and shared TypeScript configurations.

```
cava-platform/
├── package.json
├── tsconfig.json
├── backend/                  # NestJS API codebase
│   ├── src/
│   │   ├── app.module.ts
│   │   ├── main.ts
│   │   ├── auth/            # Auth, JWT, RBAC guards
│   │   ├── courses/         # Course, section, and lesson models
│   │   ├── webinars/        # Webinar structure and Zoom integration
│   │   ├── payments/        # Razorpay endpoints & webhooks
│   │   └── shared/          # DB structures, exceptions, logger modules
│   ├── test/
│   ├── TypeORM-config.ts
│   └── package.json
└── frontend/                 # Vite & React Single-Page Application
    ├── public/
    ├── src/
    │   ├── main.tsx
    │   ├── App.tsx
    │   ├── assets/          # Static assets & vectors
    │   ├── components/      # Global reusable design blocks (UI cards, headers)
    │   ├── context/         # App contexts (MUI Theme configurations)
    │   ├── features/        # Feature modules (Auth, Dashboard, Courses, Webinars)
    │   ├── hooks/           # Custom React hooks (useAuth, useIntersectionObserver)
    │   ├── store/           # Redux Toolkit setup & slices
    │   ├── theme/           # Customized MUI HSL theme structure
    │   └── utils/           # Helper classes, formatters, Axios configurations
    ├── vite.config.ts
    └── package.json
```

---

## 9. Route Structure

All client application routes are managed by standard browser router logic via React Router v6.

### Public Pages
* `/` - Rich Hero Page, quick immigration evaluation, success stories carousel, and call-to-actions.
* `/courses` - Searchable catalog of learning systems.
* `/webinars` - Directory of live consulting and webinar events.
* `/faq` - Interactive FAQs.
* `/terms`, `/privacy` - Regulatory documents.

### Student Dashboard Portal (Private Routes)
* `/dashboard` - Overview widgets, progress benchmarks, recent lessons.
* `/dashboard/courses/:slug` - Video panel, modular course content outline, interactive tabs.
* `/dashboard/webinars` - Registered events with one-click access links.
* `/dashboard/payments` - Transaction lists, billing receipts, installment updates.
* `/dashboard/support` - Interactive ticket workspace.

### Administrative Control Hub (Admin Protected Routes)
* `/admin` - Aggregated charts and analytics reports.
* `/admin/courses` - Dynamic interactive grid with full CRUD operations for courses.
* `/admin/webinars` - Creator workspace for scheduling Zoom sessions.
* `/admin/leads` - Sales pipeline with Drag & Drop column assignments.
* `/admin/support` - Response desk with real-time markdown support.

---

## 10. State Management Structure

We enforce a strict separation of concerns for application state:

```
                            ┌────────────────────────┐
                            │    User Actions / UI   │
                            └───────────┬────────────┘
                                        │
                 ┌──────────────────────┴──────────────────────┐
                 ▼                                             ▼
     ┌───────────────────────┐                     ┌───────────────────────┐
     │  Server State Cached  │                     │   Local App States    │
     │   via React Query     │                     │   via Redux Toolkit   │
     ├───────────────────────┤                     ├───────────────────────┤
     │ * Courses list        │                     │ * Authentication      │
     │ * Lessons progress    │                     │ * Global dark/light   │
     │ * Webinars schedules  │                     │ * UI sidebar toggle   │
     │ * Support ticket log  │                     │ * Multi-step checkout │
     └───────────────────────┘                     └───────────────────────┘
```

---

## 11. Reusable Component Structure

To prevent duplication and guarantee visual consistency, we maintain a highly isolated collection of UI components:

* **`BaseLayout`**: Wraps dashboard views with top navigation banners, dynamic sidebars, and custom notification systems.
* **`VideoPlayer`**: Custom component wrapping HLS streams, emitting analytics progress ticks, capturing visibility loss, and auto-saving current playback timestamp.
* **`CourseCard`**: Elegant product item containing cover art, relative category badges, progress meters, and smart CTA buttons.
* **`StatusBadge`**: Generic component for standard statuses (`paid`, `pending`, `active`, `resolved`), using distinct color gradients.
* **`AsyncBoundary`**: High-grade component wrapping Suspense states, skeleton frameworks, and error-boundary fallback designs.

---

## 12. UI/UX Sitemap

The structural organization of pages and access credentials.

```
                                  [Public Domain Root]
                                           │
       ┌───────────────┬───────────────────┼───────────────────┬───────────────┐
       ▼               ▼                   ▼                   ▼               ▼
  [Home Page]   [Catalog Page]    [Live Webinars]       [Login Page]   [Register Page]
                       │                   │                   │
                       │                   │                   ▼ (Auth Redirect)
                       ▼                   ▼             [User Dashboard]
               [Details & Cart]     [Payment Gateway]          │
                       │                   │       ┌───────────┴───────────┐
                       ▼                   ▼       ▼                       ▼
                [Direct Access/Enrollment]    [My Courses]          [Support Desk]
```

---

## 13. User Flow Diagrams

Student checkout workflow:

```mermaid
sequenceDiagram
    autonumber
    actor Student as Student
    participant UI as React UI Portal
    participant API as NestJS Server
    participant Gateway as Razorpay Checkout
    
    Student->>UI: Select course and click "Buy Now"
    UI->>API: POST /api/v1/payments/create-order {courseId}
    API->>API: Validate user enrollment status & calculate price
    API->>API: Generate Razorpay Order via SDK
    API-->>UI: Return order details (orderId, amount, keyId)
    UI->>Gateway: Open Checkout overlay
    Student->>Gateway: Complete secure transaction auth
    Gateway-->>UI: Return transaction payload (paymentId, signature)
    UI->>API: POST /api/v1/payments/verify-signature {payload}
    API->>API: Verify HMAC checksum & record payment details
    API->>API: Initialize course enrollment record
    API-->>UI: Return Success Response
    UI->>Student: Display success screen & unlock course
```

---

## 14. Admin Flow Diagrams

LMS Course publishing and content management workflow:

```mermaid
graph TD
    A[Admin: Enter Admin Dashboard] --> B[Navigate to Course Management]
    B --> C[Click Create Course]
    C --> D[Submit details: title, category, description, price]
    D --> E[Create Course Sections]
    E --> F[Add lessons to section]
    F --> G[Upload lesson video asset via Cloudinary Direct Upload]
    G --> H[Cloudinary returns secure video URL & metadata]
    H --> I[Save Course metadata as Published]
    I --> J[Course immediately updates in student storefront catalog]
```

---

## 15. Razorpay Integration Flow

To ensure high-grade reliability, we utilize dual checkout validation:

1. **Client-Side Signature Capture**: The React interface receives the metadata from Razorpay and forwards it directly to the server.
2. **Server-Side Verification**: The NestJS server recalculates the signature using HMAC-SHA256, compares it to the payload signature, and moves the status from `pending` to `completed`.
3. **Robust Webhook Integration**: A background webhook listener processes asynchronous events from Razorpay (e.g. `payment.captured` or `refund.processed`), safeguarding data consistency in case of sudden network drops during checkout.

---

## 16. Webinar Integration Flow

1. **Zoom OAuth Authorization**: The server accesses high-privilege operations using Server-to-Server OAuth credentials.
2. **Dynamic Zoom Meeting Creation**: Scheduled webinars dynamically spin up custom meeting IDs on Zoom, saving meeting URLs and passcode configurations to the database.
3. **Automated User Check-in**: Upon hitting the `Join Webinar` button on the dashboard, the system logs a registration tick to `webinar_registrations` before redirecting the user to the web-client Zoom frame.

---

## 17. Email & WhatsApp Notification Flow

Transactional updates use an asynchronous event-driven system to prevent delays during checkout and user registration:

```
                  ┌────────────────────────────────────────┐
                  │ Event Fired (e.g., Course Purchased)   │
                  └───────────────────┬────────────────────┘
                                      │
                                      ▼
                      ┌───────────────────────────────┐
                      │    Redis Event Queue (Bull)   │
                      └───────────────┬───────────────┘
                                      │
                         ┌────────────┴────────────┐
                         ▼                         ▼
              ┌─────────────────────┐   ┌─────────────────────┐
              │ Nodemailer Worker   │   │ WhatsApp API Worker │
              ├─────────────────────┤   ├─────────────────────┤
              │ Sends personalized  │   │ Triggers templates  │
              │ HTML receipt with   │   │ with receipt info   │
              │ PDF attachment      │   │ to student's phone  │
              └─────────────────────┘   └─────────────────────┘
```

---

## 18. CI/CD Pipeline (GitHub Actions)

Our automated CI/CD pipeline enforces high code quality before deployments:

```
[Developer Push / PR]
       │
       ▼
[GitHub Actions Runner]
       ├── Lint & Formatting (ESLint + Prettier)
       ├── Type Checking (TypeScript Compiler `tsc`)
       ├── Unit & Integration Tests (Jest)
       ├── Build Step (Production Vite build & NestJS compilation)
       └── Deploy Stage
             ├── RSYNC production bundles to Hostinger Cloud Host
             ├── Restart NestJS process via PM2 instance
             └── Run TypeORM DB migrations
```

---

## 19. DevOps Architecture

* **Process Management**: Backend server runs under **PM2** with active clustering configurations for automated zero-downtime reboots.
* **Logging System**: A custom logger format writes security triggers, request failures, and system events to dynamic log files (`combined.log`, `error.log`).
* **Environment Configuration**: We enforce strict environment separation via `.env` structures. The `.env.production` configuration contains highly secured credentials for Stripe, Razorpay, and PostgreSQL databases, and is excluded from source control.

---

## 20. Hosting Architecture

Cava's production environment is optimized for Hostinger Cloud Hosting.

* **Static Assets Delivery**: The React SPA compiled distribution folder (`/dist`) is served via Hostinger's high-speed static content engines, with global CDN caching configured via Cloudflare.
* **API Routing & Reverse Proxy**: Subdomain mappings route all `/api/*` traffic directly to the NestJS PM2 instance listening locally on port `5000`.
* **Database Optimization**: PostgreSQL uses connections optimization, configured with robust connection pooling to scale seamlessly past 10,000 active client queries.

---

## 21. Security Checklist

* [ ] **Transport Layer Security**: Fully enforce HTTPS and active HSTS headers.
* [ ] **Helmet Integration**: Set secure HTTP response headers, including XSS protection and framing policies.
* [ ] **API Protection**: Apply strict endpoint rate limiting using dynamic client IP mapping.
* [ ] **Database Integrity**: Enforce strict parameterized SQL queries via TypeORM to prevent injection.
* [ ] **Cross-Site Scripting (XSS)**: Clean all custom user input strings using sanitizers on both the frontend and backend.
* [ ] **CORS Configuration**: Restrict accepted origins to verified domain paths.
* [ ] **Authentication Security**: Store long-lived session refresh tokens in secure HttpOnly cookies with `Secure` and `SameSite=Strict` attributes.

---

## 22. Performance Optimization Checklist

* [ ] **Frontend Lazy Loading**: Implement dynamic components importing via `React.lazy()` to reduce initial bundle size.
* [ ] **Asset Delivery**: Serve optimized graphics using custom media format optimizations (e.g. WebP/AVIF formats) and fetch optimizations.
* [ ] **Client-Side Caching**: Implement robust React Query cache strategies to minimize redundant server requests.
* [ ] **High-Speed Asset Delivery**: Route all static assets, media formats, and structural stylesheets through Cloudflare CDN.
* [ ] **Data Retrieval**: Implement pagination limits on all dynamic listings endpoints to prevent heavy database loads.

---

## 23. Sprint Planning

### Sprint 1: Setup & Core Infrastructure (Weeks 1-2)
* Initialize backend NestJS monorepos and database migration systems.
* Build the core frontend React project, configure Redux Toolkit, React Query, and Material UI systems.
* Design core database entities and run initial database migrations.

### Sprint 2: Authentication & Security (Weeks 3-4)
* Implement register, login, refresh token, and RBAC guard middleware on the backend.
* Implement authentication forms, routing protections, and persistent session state on the frontend.

### Sprint 3: Course Delivery (LMS) (Weeks 5-6)
* Develop courses, sections, and lessons API structures. Integrate with Cloudinary Video API.
* Build the course catalog, lesson dynamic video panels, progress updates, and dashboards.

### Sprint 4: Webinars & Bookings (Weeks 7-8)
* Build Zoom Server-to-Server API connectors to automate scheduling.
* Build frontend lists, register integrations, and join countdown modules.

### Sprint 5: Payment Gateway & Invoicing (Weeks 9-10)
* Set up dynamic order creations, checkout views, and checkout validation routes.
* Generate and email automated dynamic invoices and PDF receipts to users.

### Sprint 6: Marketing Campaigns & CRM (Weeks 11-12)
* Build leads modules, Drag & Drop kanban pipelines, and customer support tracking.
* Set up Bull queues to automate batch emails and WhatsApp campaigns.

---

## 24. Development Roadmap

```
Phase 1: Foundation (Sprints 1-2)  ──►  Phase 2: Core Platform LMS (Sprints 3-4)
                                                       │
                                                       ▼
Phase 4: Release & Handover (Sprint 6)  ◄──  Phase 3: Payments & Marketing (Sprint 5)
```

---

## 25. Project Milestones

1. **Milestone 1 (Core Setup)**: Monorepo created, linting, routing, theme framework, and TypeORM connection active.
2. **Milestone 2 (Authentication System)**: User onboarding, login, RBAC controls, and dashboard shells fully operational.
3. **Milestone 3 (LMS System)**: Fully integrated video course platform, complete with dynamic lessons progress tracking.
4. **Milestone 4 (Commerce Ready)**: Secure Razorpay integration verified, course enrollments unlocked instantly on payment.
5. **Milestone 5 (Live System)**: Seamless Zoom webinars listing, custom Zoom meetings scheduled, automated WhatsApp/Email alerts.
6. **Milestone 6 (Product Complete)**: Complete DevOps workflows, automated CI/CD pipeline, performance checks, and live site deployment.

---

## 26. Deployment Guide

### Environment Preparation
1. Access the Hostinger control panel or VPS command line and confirm that Node.js (v18+) and PostgreSQL are installed.
2. Clone the repository and configure the production environments using a secure `.env` file containing database connections and API keys.

### Server Setup (NestJS)
1. Run `npm install` and compile the codebase using `npm run build`.
2. Apply pending database schema migrations with TypeORM.
3. Launch the API application with PM2: `pm2 start dist/main.js --name "cava-backend" -i max`.

### Client Deployment (React)
1. Run `npm install` and compile the frontend distribution: `npm run build`.
2. Configure Cloudflare DNS records to route traffic to the server.
3. Upload the React `/dist` directory to the Hostinger public HTML folder.

---

## 27. Production Checklist

* [ ] Enforce production environment settings and configure SSL certificates.
* [ ] Verify that TypeORM database migration states are fully up to date.
* [ ] Configure PM2 to run in cluster mode and enable auto-restart.
* [ ] Verify Webhook validation checks are configured for Razorpay and Zoom events.
* [ ] Ensure all debug and diagnostic console logs are disabled.
* [ ] Implement an automated database backup cron job.
* [ ] Confirm that your Cloudflare web application firewall is active.

---

## 28. Future Scalability Plan

* **Subsystem Partitioning**: Separate intensive backend workflows (such as email campaigns and video processing pipelines) into dedicated microservices.
* **Caching Strategy**: Configure an independent Redis server to cache frequent read operations (such as course listings and public sitemaps).
* **Database Scaling**: Set up a PostgreSQL primary-replica architecture to distribute read and write database queries under heavy user traffic.
* **Storage Optimization**: Set up a secure CDN to deliver course attachments, documents, and assets directly from Cloudinary.

---

## Technical Questions & Clarifications

Please review the design options below. We will proceed with the implementation plan once these items are confirmed:
1. **Hostinger Hosting Type**: Are we using a Hostinger Linux VPS (enabling direct control over PM2 and Node.js) or a Hostinger Business Web Hosting package (which runs on shared servers and requires structured setup)? A VPS is highly recommended for scalability and performance.
2. **Razorpay Currency**: Do you want to process payments in INR (default for Razorpay in India) or dynamically support multiple international currencies?
3. **Video Compression**: Should we configure Cloudinary to auto-transcode and optimize uploaded video resolutions (such as 480p, 720p, 1080p and adaptive HLS streaming) to optimize bandwidth usage for mobile users?

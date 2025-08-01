# 🏗️ STRUKTUR FOLDER & KOMPONEN NEXT.JS

## 📁 Recommended Project Structure

```
jurnal_mu/
├── app/                              # Next.js 14 App Router
│   ├── (auth)/                       # Route groups for auth pages
│   │   ├── login/
│   │   │   └── page.tsx
│   │   ├── register/
│   │   │   └── page.tsx
│   │   └── forgot-password/
│   │       └── page.tsx
│   ├── (dashboard)/                  # Protected dashboard routes
│   │   ├── admin/                    # Admin-only routes
│   │   │   ├── dashboard/
│   │   │   │   └── page.tsx
│   │   │   ├── users/
│   │   │   │   ├── page.tsx
│   │   │   │   └── [id]/
│   │   │   │       ├── page.tsx
│   │   │   │       └── edit/
│   │   │   │           └── page.tsx
│   │   │   ├── universities/
│   │   │   │   ├── page.tsx
│   │   │   │   └── [id]/
│   │   │   │       └── page.tsx
│   │   │   ├── subject-areas/
│   │   │   │   └── page.tsx
│   │   │   ├── assessment-elements/
│   │   │   │   └── page.tsx
│   │   │   ├── development/
│   │   │   │   ├── page.tsx
│   │   │   │   └── [id]/
│   │   │   │       └── page.tsx
│   │   │   ├── support/
│   │   │   │   ├── page.tsx
│   │   │   │   └── [ticketId]/
│   │   │   │       └── page.tsx
│   │   │   └── resources/
│   │   │       ├── page.tsx
│   │   │       ├── create/
│   │   │       │   └── page.tsx
│   │   │       └── [id]/
│   │   │           ├── page.tsx
│   │   │           └── edit/
│   │   │               └── page.tsx
│   │   ├── user/                     # User (Pengelola Jurnal) routes
│   │   │   ├── dashboard/
│   │   │   │   └── page.tsx
│   │   │   ├── profile/
│   │   │   │   └── page.tsx
│   │   │   ├── journals/
│   │   │   │   ├── page.tsx
│   │   │   │   ├── create/
│   │   │   │   │   └── page.tsx
│   │   │   │   └── [id]/
│   │   │   │       ├── page.tsx
│   │   │   │       ├── edit/
│   │   │   │       │   └── page.tsx
│   │   │   │       ├── assessment/
│   │   │   │       │   └── page.tsx
│   │   │   │       └── development/
│   │   │   │           └── page.tsx
│   │   │   ├── development/
│   │   │   │   ├── page.tsx
│   │   │   │   └── [id]/
│   │   │   │       └── page.tsx
│   │   │   ├── support/
│   │   │   │   ├── page.tsx
│   │   │   │   ├── create/
│   │   │   │   │   └── page.tsx
│   │   │   │   └── [ticketId]/
│   │   │   │       └── page.tsx
│   │   │   └── resources/
│   │   │       └── page.tsx
│   │   ├── reviewer/                 # Reviewer routes
│   │   │   ├── dashboard/
│   │   │   │   └── page.tsx
│   │   │   ├── assignments/
│   │   │   │   ├── page.tsx
│   │   │   │   └── [id]/
│   │   │   │       └── page.tsx
│   │   │   └── profile/
│   │   │       └── page.tsx
│   │   └── layout.tsx                # Dashboard layout with sidebar
│   ├── (public)/                     # Public routes
│   │   ├── journals/
│   │   │   ├── page.tsx
│   │   │   └── [id]/
│   │   │       └── page.tsx
│   │   ├── universities/
│   │   │   ├── page.tsx
│   │   │   └── [id]/
│   │   │       └── page.tsx
│   │   ├── about/
│   │   │   └── page.tsx
│   │   ├── contact/
│   │   │   └── page.tsx
│   │   └── resources/
│   │       ├── page.tsx
│   │       └── [id]/
│   │           └── page.tsx
│   ├── api/                          # API routes (minimal, mostly Supabase direct)
│   │   ├── auth/
│   │   │   └── callback/
│   │   │       └── route.ts
│   │   ├── upload/
│   │   │   └── route.ts
│   │   └── webhooks/
│   │       └── supabase/
│   │           └── route.ts
│   ├── globals.css
│   ├── layout.tsx                    # Root layout
│   ├── page.tsx                      # Landing page
│   ├── loading.tsx
│   ├── error.tsx
│   └── not-found.tsx
├── components/                       # Reusable UI components
│   ├── ui/                           # shadcn/ui components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── form.tsx
│   │   ├── input.tsx
│   │   ├── select.tsx
│   │   ├── table.tsx
│   │   ├── tabs.tsx
│   │   ├── dialog.tsx
│   │   ├── toast.tsx
│   │   ├── badge.tsx
│   │   ├── progress.tsx
│   │   ├── chart.tsx
│   │   └── ... (other shadcn components)
│   ├── layout/                       # Layout components
│   │   ├── Header.tsx
│   │   ├── Sidebar.tsx
│   │   ├── Footer.tsx
│   │   ├── Breadcrumb.tsx
│   │   └── MobileNav.tsx
│   ├── auth/                         # Authentication components
│   │   ├── LoginForm.tsx
│   │   ├── RegisterForm.tsx
│   │   ├── SSOButtons.tsx
│   │   ├── ProtectedRoute.tsx
│   │   └── AuthProvider.tsx
│   ├── dashboard/                    # Dashboard-specific components
│   │   ├── StatCard.tsx
│   │   ├── DashboardChart.tsx
│   │   ├── RecentActivity.tsx
│   │   ├── NotificationBell.tsx
│   │   └── QuickActions.tsx
│   ├── journals/                     # Journal-related components
│   │   ├── JournalCard.tsx
│   │   ├── JournalList.tsx
│   │   ├── JournalForm.tsx
│   │   ├── JournalDetail.tsx
│   │   ├── AssessmentForm.tsx
│   │   ├── SintaBadge.tsx
│   │   └── JournalSearch.tsx
│   ├── forms/                        # Complex form components
│   │   ├── ProfileForm.tsx
│   │   ├── UniversityForm.tsx
│   │   ├── AssessmentElementForm.tsx
│   │   ├── DevelopmentForm.tsx
│   │   ├── SupportTicketForm.tsx
│   │   ├── ResourceForm.tsx
│   │   └── FileUpload.tsx
│   ├── tables/                       # Data table components
│   │   ├── DataTable.tsx
│   │   ├── UserTable.tsx
│   │   ├── JournalTable.tsx
│   │   ├── TicketTable.tsx
│   │   └── TablePagination.tsx
│   ├── charts/                       # Chart components
│   │   ├── BarChart.tsx
│   │   ├── LineChart.tsx
│   │   ├── PieChart.tsx
│   │   ├── StatisticsChart.tsx
│   │   └── TrendChart.tsx
│   ├── common/                       # Common utility components
│   │   ├── LoadingSpinner.tsx
│   │   ├── ErrorBoundary.tsx
│   │   ├── ConfirmDialog.tsx
│   │   ├── StatusBadge.tsx
│   │   ├── RoleGuard.tsx
│   │   ├── SearchInput.tsx
│   │   ├── FilterDropdown.tsx
│   │   ├── DatePicker.tsx
│   │   └── Pagination.tsx
│   └── providers/                    # Context providers
│       ├── SupabaseProvider.tsx
│       ├── AuthProvider.tsx
│       ├── ThemeProvider.tsx
│       └── ToastProvider.tsx
├── lib/                              # Utility libraries
│   ├── supabase/
│   │   ├── client.ts                 # Client-side Supabase client
│   │   ├── server.ts                 # Server-side Supabase client
│   │   ├── middleware.ts             # Middleware helper
│   │   └── types.ts                  # Database type definitions
│   ├── auth/
│   │   ├── config.ts
│   │   ├── providers.ts
│   │   └── utils.ts
│   ├── validations/                  # Zod validation schemas
│   │   ├── auth.ts
│   │   ├── journal.ts
│   │   ├── user.ts
│   │   ├── assessment.ts
│   │   ├── development.ts
│   │   └── support.ts
│   ├── utils/
│   │   ├── cn.ts                     # className utility
│   │   ├── date.ts                   # Date utilities
│   │   ├── format.ts                 # Format utilities
│   │   ├── constants.ts              # App constants
│   │   └── helpers.ts                # Helper functions
│   ├── hooks/                        # Custom React hooks
│   │   ├── useAuth.ts
│   │   ├── useJournals.ts
│   │   ├── useAssessments.ts
│   │   ├── useDevelopment.ts
│   │   ├── useSupport.ts
│   │   ├── useUpload.ts
│   │   └── useDebounce.ts
│   └── api/                          # API helper functions
│       ├── journals.ts
│       ├── users.ts
│       ├── assessments.ts
│       ├── development.ts
│       ├── support.ts
│       ├── universities.ts
│       └── resources.ts
├── types/                            # TypeScript type definitions
│   ├── database.ts                   # Generated from Supabase
│   ├── auth.ts
│   ├── journal.ts
│   ├── user.ts
│   ├── assessment.ts
│   ├── development.ts
│   ├── support.ts
│   └── global.ts
├── styles/                           # Additional styles
│   ├── globals.css
│   ├── components.css
│   └── dashboard.css
├── public/                           # Static assets
│   ├── images/
│   │   ├── logos/
│   │   ├── icons/
│   │   ├── hero/
│   │   └── placeholders/
│   ├── documents/
│   └── favicon.ico
├── docs/                             # Documentation
│   ├── API.md
│   ├── DEPLOYMENT.md
│   ├── CONTRIBUTING.md
│   └── CHANGELOG.md
├── middleware.ts                     # Next.js middleware
├── next.config.js
├── tailwind.config.js
├── package.json
├── tsconfig.json
├── .env.local
├── .env.example
└── README.md
```

## 🔧 Key Architecture Decisions

### 1. **Route Organization**
- **Route Groups**: `(auth)`, `(dashboard)`, `(public)` for logical separation
- **Role-based Routing**: Separate folders for `admin`, `user`, `reviewer`
- **Nested Layouts**: Different layouts for auth, dashboard, and public pages

### 2. **Component Architecture**
- **Atomic Design**: Components organized by complexity and reusability
- **Feature-based Grouping**: Components grouped by domain (journals, auth, etc.)
- **UI Library**: shadcn/ui for consistent design system

### 3. **State Management**
- **Server State**: React Query/TanStack Query for server state
- **Client State**: Zustand for client-side state management
- **Auth State**: Supabase Auth with React Context

### 4. **Type Safety**
- **Database Types**: Auto-generated from Supabase schema
- **Validation**: Zod schemas for runtime validation
- **API Types**: Consistent typing across client and server

### 5. **Performance Optimizations**
- **SSR/SSG**: Appropriate rendering strategies per page type
- **Code Splitting**: Route-based and component-based splitting
- **Image Optimization**: Next.js Image component
- **Caching**: Supabase caching + React Query

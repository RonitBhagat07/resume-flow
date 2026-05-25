Frontend Structure - Resume Builder SaaS
=========================================

This folder contains all frontend-related files including React components, pages, hooks, and styling.

Folder Structure
================

frontend/
├── app/
│   ├── auth/
│   │   ├── sign-up/
│   │   │   └── page.tsx        # Sign-up page
│   │   ├── login/
│   │   │   └── page.tsx        # Login page
│   │   ├── callback/
│   │   │   └── route.ts        # OAuth callback
│   │   └── error/
│   │       └── page.tsx        # Auth error page
│   ├── dashboard/
│   │   ├── page.tsx            # Resume list dashboard
│   │   ├── layout.tsx          # Dashboard layout wrapper
│   │   └── editor/
│   │       └── [id]/
│   │           └── page.tsx    # Resume editor
│   ├── page.tsx                # Landing page
│   ├── layout.tsx              # Root layout
│   └── globals.css             # Global styles
├── components/
│   ├── landing/
│   │   ├── hero.tsx            # Hero section
│   │   ├── features.tsx        # Features showcase
│   │   ├── templates-preview.tsx # Templates preview
│   │   ├── cta.tsx             # Call-to-action
│   │   └── footer.tsx          # Footer
│   ├── dashboard/
│   │   ├── header.tsx          # Dashboard header
│   │   └── resume-card.tsx     # Resume card component
│   ├── editor/
│   │   ├── resume-form.tsx     # Main form editor
│   │   ├── resume-preview.tsx  # Live preview
│   │   └── color-picker.tsx    # Color customization
│   ├── ui/                     # shadcn/ui components
│   │   ├── button.tsx
│   │   ├── input.tsx
│   │   ├── card.tsx
│   │   └── ... (other UI components)
│   ├── error-boundary.tsx      # Error boundary wrapper
│   └── theme-provider.tsx      # Theme context provider
├── hooks/
│   ├── use-auto-save.ts        # Auto-save functionality
│   └── use-auth.ts             # Authentication hook
├── lib/
│   ├── supabase/
│   │   ├── client.ts           # Supabase client setup
│   │   ├── server.ts           # Server-side Supabase
│   │   └── proxy.ts            # Proxy for session handling
│   ├── pdf-export.ts           # PDF export utility
│   └── utils.ts                # Helper utilities
├── middleware.ts               # Next.js middleware
├── public/
│   ├── images/                 # Image assets
│   └── icons/                  # Icon assets
├── styles/
│   └── tailwind.config.ts      # Tailwind configuration
└── README.md                   # Frontend documentation

Page Structure
==============

Landing Page (/)
- Hero section with animated background
- Features showcase
- Templates preview carousel
- Testimonials section
- Call-to-action buttons
- Footer with links

Auth Pages (/auth/*)
- Sign-up page with email/password form
- Login page with form and "forgot password" link
- OAuth integration (Google)
- Error page for auth failures
- Callback handler for OAuth flows

Dashboard (/dashboard)
- Header with user profile and logout
- Resume list in grid layout
- Create new resume button
- Edit, delete, duplicate actions per resume
- Search and filter functionality
- Recently updated section

Resume Editor (/dashboard/editor/:id)
- Split-view layout (left: form, right: preview)
- Collapsible sections for resume content
- Live preview that updates in real-time
- PDF export button
- Customization panel for colors, fonts, spacing
- Auto-save indicator

Component Hierarchy
===================

Layout Tree:
├── RootLayout (app/layout.tsx)
│   ├── ThemeProvider
│   ├── ErrorBoundary
│   ├── DashboardLayout (if authenticated)
│   │   ├── DashboardHeader
│   │   └── Page Content
│   └── AuthLayout (if not authenticated)
│       └── Auth Page Content

Landing Page:
├── Hero
├── Features
├── TemplatesPreview
├── CTA
└── Footer

Editor Page:
├── DashboardHeader
├── ErrorBoundary
│   ├── ResumeForm
│   │   ├── PersonalInfoSection
│   │   ├── EducationSection
│   │   ├── ExperienceSection
│   │   ├── SkillsSection
│   │   └── CustomizationPanel
│   └── ResumePreview
│       └── TemplateRenderer

Styling System
==============

Global Styles: app/globals.css
- CSS Variables for dark theme
- Color palette definition
- Tailwind CSS configuration

Design Tokens:
- --background: #0f172a (primary background)
- --foreground: #f1f5f9 (primary text)
- --primary: #3b82f6 (blue accent)
- --secondary: #8b5cf6 (purple accent)
- --card: #1e293b (card background)

Component Styling: Tailwind CSS Classes
- Responsive prefixes: sm:, md:, lg:, xl:
- Dark mode optimized
- Accessibility considerations

State Management
================

Context API for:
- Authentication state
- User profile
- Selected resume

Hooks for:
- Auto-save functionality
- Form state management
- File uploads

Libraries:
- React Hook Form: Form state and validation
- React Hot Toast: Notifications
- Framer Motion: Animations
- Zustand: Optional for complex state

Routing
=======

Public Routes:
/ - Landing page
/auth/sign-up - Sign-up
/auth/login - Login

Protected Routes (require authentication):
/dashboard - Resume list
/dashboard/editor/:id - Resume editor

Authentication Flow:
1. User signs up/logs in
2. Supabase creates session
3. Session stored in httpOnly cookie
4. Middleware verifies session on protected routes
5. User redirected to /auth/login if not authenticated

Performance Optimizations
=========================

Code Splitting:
- Next.js dynamic imports for heavy components
- Lazy load templates
- Route-based code splitting

Rendering:
- Server-side rendering for landing page
- Client-side rendering for editor (real-time updates)
- Memoized components to prevent unnecessary re-renders

Caching:
- SWR for API calls with caching
- Static generation for landing page
- Revalidation tags for data updates

Accessibility
==============

WCAG 2.1 Compliance:
- Semantic HTML elements
- ARIA labels and roles
- Keyboard navigation support
- Color contrast ratios met
- Focus indicators visible
- Error messages associateto form fields

Key Features:
- Screen reader support
- Mobile-friendly touch targets
- Reduced motion support
- High contrast mode support

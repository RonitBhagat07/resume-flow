Backend Structure - Resume Builder SaaS
======================================

This folder contains all backend-related files, configuration, and database schema.

Folder Structure
================

backend/
├── database/
│   ├── schema.sql              # Main PostgreSQL schema for Supabase
│   ├── migrations/             # Database migrations (if needed)
│   └── seed-data.sql          # Optional: Initial seed data
├── api-routes/
│   ├── auth.ts                # Authentication endpoints
│   ├── resumes.ts             # Resume CRUD operations
│   ├── export.ts              # PDF export endpoints
│   └── templates.ts           # Template data endpoints
├── lib/
│   ├── database.ts            # Database connection helpers
│   ├── auth.ts                # Authentication utilities
│   └── validation.ts          # Input validation schemas
├── middleware/
│   ├── auth-middleware.ts     # Authentication middleware
│   ├── error-handler.ts       # Error handling middleware
│   └── rls-helper.ts          # Row-Level Security helpers
├── types/
│   ├── database.ts            # Database type definitions
│   ├── resume.ts              # Resume data types
│   └── api.ts                 # API response types
├── config/
│   ├── supabase.ts            # Supabase client configuration
│   └── environment.ts         # Environment variables setup
└── README.md                  # Backend documentation

Database Schema Overview
========================

Tables Created:
1. profiles - User profile information
2. resumes - Resume metadata and references
3. resume_personal_info - Personal details section
4. resume_education - Education history
5. resume_experience - Work experience
6. resume_skills - Technical skills
7. resume_projects - Portfolio projects
8. resume_languages - Languages spoken
9. resume_certifications - Certifications
10. resume_settings - Resume customization settings

All tables have:
- Row-Level Security (RLS) enabled
- User-based access control
- Cascade delete on user deletion
- Audit timestamps (created_at, updated_at)
- UUID primary keys

How to Run Schema
=================

1. Navigate to Supabase Console: https://app.supabase.com
2. Go to SQL Editor
3. Copy entire contents of schema.sql
4. Paste into SQL Editor
5. Click "Run"
6. All tables and RLS policies will be created

Or run directly using Supabase CLI:
  supabase db push

Environment Variables
=====================

Backend requires these Supabase environment variables:
- NEXT_PUBLIC_SUPABASE_URL
- NEXT_PUBLIC_SUPABASE_ANON_KEY
- SUPABASE_SERVICE_ROLE_KEY (server-side only)

API Routes Summary
==================

POST /api/auth/signup           - Register new user
POST /api/auth/login            - User login
POST /api/auth/logout           - User logout
GET  /api/auth/me               - Get current user

GET  /api/resumes               - List user's resumes
POST /api/resumes               - Create new resume
GET  /api/resumes/:id           - Get resume by ID
PUT  /api/resumes/:id           - Update resume
DELETE /api/resumes/:id         - Delete resume
POST /api/resumes/:id/duplicate - Duplicate resume

POST /api/export/pdf            - Export resume as PDF
POST /api/export/docx           - Export resume as DOCX

GET  /api/templates             - List available templates
GET  /api/templates/:id         - Get template details

Database Connection
===================

For server-side operations, use:
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

Row-Level Security (RLS)
========================

All data operations are protected by RLS policies:
- Users can only SELECT their own data
- Users can only INSERT data with their user_id
- Users can only UPDATE their own data
- Users can only DELETE their own data

This is enforced at the database level for maximum security.

# ResumeFlow - Complete Project Structure & SQL Commands

## Project Organization

```
resumeflow/
│
├── BACKEND/              ← Database, SQL, API routes, server logic
│   ├── database/
│   │   ├── schema.sql                 # ⭐ Main SQL Schema (see below)
│   │   ├── migrations/
│   │   └── seed-data.sql
│   ├── api-routes/
│   │   ├── auth.ts
│   │   ├── resumes.ts
│   │   ├── export.ts
│   │   └── templates.ts
│   ├── lib/
│   │   ├── database.ts
│   │   ├── auth.ts
│   │   └── validation.ts
│   ├── middleware/
│   │   ├── auth-middleware.ts
│   │   ├── error-handler.ts
│   │   └── rls-helper.ts
│   ├── types/
│   │   ├── database.ts
│   │   ├── resume.ts
│   │   └── api.ts
│   ├── config/
│   │   ├── supabase.ts
│   │   └── environment.ts
│   └── README.md
│
├── FRONTEND/             ← React components, pages, UI, styling
│   ├── app/
│   │   ├── auth/
│   │   │   ├── sign-up/page.tsx
│   │   │   ├── login/page.tsx
│   │   │   ├── callback/route.ts
│   │   │   └── error/page.tsx
│   │   ├── dashboard/
│   │   │   ├── page.tsx
│   │   │   ├── layout.tsx
│   │   │   └── editor/[id]/page.tsx
│   │   ├── page.tsx              # Landing page
│   │   ├── layout.tsx
│   │   └── globals.css
│   ├── components/
│   │   ├── landing/
│   │   │   ├── hero.tsx
│   │   │   ├── features.tsx
│   │   │   ├── templates-preview.tsx
│   │   │   ├── cta.tsx
│   │   │   └── footer.tsx
│   │   ├── dashboard/
│   │   │   ├── header.tsx
│   │   │   └── resume-card.tsx
│   │   ├── editor/
│   │   │   ├── resume-form.tsx
│   │   │   ├── resume-preview.tsx
│   │   │   └── color-picker.tsx
│   │   ├── ui/
│   │   │   └── (shadcn components)
│   │   ├── error-boundary.tsx
│   │   └── theme-provider.tsx
│   ├── hooks/
│   │   ├── use-auto-save.ts
│   │   └── use-auth.ts
│   ├── lib/
│   │   ├── supabase/
│   │   │   ├── client.ts
│   │   │   ├── server.ts
│   │   │   └── proxy.ts
│   │   ├── pdf-export.ts
│   │   └── utils.ts
│   ├── middleware.ts
│   ├── public/
│   └── README.md
│
└── ROOT/
    ├── package.json
    ├── tsconfig.json
    ├── next.config.js
    ├── tailwind.config.ts
    └── .env.local
```

---

## Complete Supabase SQL Schema

### Overview
- **Total Tables**: 10
- **All tables have RLS enabled**: Yes
- **Authentication**: Supabase Auth
- **Database**: PostgreSQL

### SQL Command - Full Schema

```sql
-- ============================================================================
-- ResumeFlow - Supabase PostgreSQL Schema
-- ============================================================================

-- 1. PROFILES TABLE - User Metadata
CREATE TABLE IF NOT EXISTS public.profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  first_name text,
  last_name text,
  email text,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now()
);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "profiles_select_own" ON public.profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "profiles_insert_own" ON public.profiles FOR INSERT WITH CHECK (auth.uid() = id);
CREATE POLICY "profiles_update_own" ON public.profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "profiles_delete_own" ON public.profiles FOR DELETE USING (auth.uid() = id);

-- 2. RESUMES TABLE - Resume Metadata
CREATE TABLE IF NOT EXISTS public.resumes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  title text NOT NULL,
  template_id text DEFAULT 'modern',
  is_default boolean DEFAULT false,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now()
);

ALTER TABLE public.resumes ENABLE ROW LEVEL SECURITY;
CREATE POLICY "resumes_select_own" ON public.resumes FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "resumes_insert_own" ON public.resumes FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "resumes_update_own" ON public.resumes FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "resumes_delete_own" ON public.resumes FOR DELETE USING (auth.uid() = user_id);

-- 3. RESUME_PERSONAL_INFO TABLE - Personal Information
CREATE TABLE IF NOT EXISTS public.resume_personal_info (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  resume_id uuid NOT NULL REFERENCES public.resumes(id) ON DELETE CASCADE,
  full_name text,
  email text,
  phone text,
  location text,
  summary text,
  website text,
  linkedin text,
  github text
);

ALTER TABLE public.resume_personal_info ENABLE ROW LEVEL SECURITY;
CREATE POLICY "resume_personal_info_select_own" ON public.resume_personal_info FOR SELECT 
  USING (resume_id IN (SELECT id FROM public.resumes WHERE auth.uid() = user_id));
CREATE POLICY "resume_personal_info_insert_own" ON public.resume_personal_info FOR INSERT 
  WITH CHECK (resume_id IN (SELECT id FROM public.resumes WHERE auth.uid() = user_id));
CREATE POLICY "resume_personal_info_update_own" ON public.resume_personal_info FOR UPDATE 
  USING (resume_id IN (SELECT id FROM public.resumes WHERE auth.uid() = user_id));
CREATE POLICY "resume_personal_info_delete_own" ON public.resume_personal_info FOR DELETE 
  USING (resume_id IN (SELECT id FROM public.resumes WHERE auth.uid() = user_id));

-- 4. RESUME_EDUCATION TABLE - Education History
CREATE TABLE IF NOT EXISTS public.resume_education (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  resume_id uuid NOT NULL REFERENCES public.resumes(id) ON DELETE CASCADE,
  school text,
  degree text,
  field_of_study text,
  start_date date,
  end_date date,
  currently_studying boolean DEFAULT false,
  description text,
  order_index integer DEFAULT 0
);

ALTER TABLE public.resume_education ENABLE ROW LEVEL SECURITY;
CREATE POLICY "resume_education_select_own" ON public.resume_education FOR SELECT 
  USING (resume_id IN (SELECT id FROM public.resumes WHERE auth.uid() = user_id));
CREATE POLICY "resume_education_insert_own" ON public.resume_education FOR INSERT 
  WITH CHECK (resume_id IN (SELECT id FROM public.resumes WHERE auth.uid() = user_id));
CREATE POLICY "resume_education_update_own" ON public.resume_education FOR UPDATE 
  USING (resume_id IN (SELECT id FROM public.resumes WHERE auth.uid() = user_id));
CREATE POLICY "resume_education_delete_own" ON public.resume_education FOR DELETE 
  USING (resume_id IN (SELECT id FROM public.resumes WHERE auth.uid() = user_id));

-- 5. RESUME_EXPERIENCE TABLE - Work Experience
CREATE TABLE IF NOT EXISTS public.resume_experience (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  resume_id uuid NOT NULL REFERENCES public.resumes(id) ON DELETE CASCADE,
  company text,
  position text,
  employment_type text,
  location text,
  start_date date,
  end_date date,
  currently_working boolean DEFAULT false,
  description text,
  order_index integer DEFAULT 0
);

ALTER TABLE public.resume_experience ENABLE ROW LEVEL SECURITY;
CREATE POLICY "resume_experience_select_own" ON public.resume_experience FOR SELECT 
  USING (resume_id IN (SELECT id FROM public.resumes WHERE auth.uid() = user_id));
CREATE POLICY "resume_experience_insert_own" ON public.resume_experience FOR INSERT 
  WITH CHECK (resume_id IN (SELECT id FROM public.resumes WHERE auth.uid() = user_id));
CREATE POLICY "resume_experience_update_own" ON public.resume_experience FOR UPDATE 
  USING (resume_id IN (SELECT id FROM public.resumes WHERE auth.uid() = user_id));
CREATE POLICY "resume_experience_delete_own" ON public.resume_experience FOR DELETE 
  USING (resume_id IN (SELECT id FROM public.resumes WHERE auth.uid() = user_id));

-- 6. RESUME_SKILLS TABLE - Technical Skills
CREATE TABLE IF NOT EXISTS public.resume_skills (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  resume_id uuid NOT NULL REFERENCES public.resumes(id) ON DELETE CASCADE,
  category text,
  skills text[],
  order_index integer DEFAULT 0
);

ALTER TABLE public.resume_skills ENABLE ROW LEVEL SECURITY;
CREATE POLICY "resume_skills_select_own" ON public.resume_skills FOR SELECT 
  USING (resume_id IN (SELECT id FROM public.resumes WHERE auth.uid() = user_id));
CREATE POLICY "resume_skills_insert_own" ON public.resume_skills FOR INSERT 
  WITH CHECK (resume_id IN (SELECT id FROM public.resumes WHERE auth.uid() = user_id));
CREATE POLICY "resume_skills_update_own" ON public.resume_skills FOR UPDATE 
  USING (resume_id IN (SELECT id FROM public.resumes WHERE auth.uid() = user_id));
CREATE POLICY "resume_skills_delete_own" ON public.resume_skills FOR DELETE 
  USING (resume_id IN (SELECT id FROM public.resumes WHERE auth.uid() = user_id));

-- 7. RESUME_PROJECTS TABLE - Portfolio Projects
CREATE TABLE IF NOT EXISTS public.resume_projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  resume_id uuid NOT NULL REFERENCES public.resumes(id) ON DELETE CASCADE,
  title text,
  description text,
  technologies text[],
  start_date date,
  end_date date,
  url text,
  order_index integer DEFAULT 0
);

ALTER TABLE public.resume_projects ENABLE ROW LEVEL SECURITY;
CREATE POLICY "resume_projects_select_own" ON public.resume_projects FOR SELECT 
  USING (resume_id IN (SELECT id FROM public.resumes WHERE auth.uid() = user_id));
CREATE POLICY "resume_projects_insert_own" ON public.resume_projects FOR INSERT 
  WITH CHECK (resume_id IN (SELECT id FROM public.resumes WHERE auth.uid() = user_id));
CREATE POLICY "resume_projects_update_own" ON public.resume_projects FOR UPDATE 
  USING (resume_id IN (SELECT id FROM public.resumes WHERE auth.uid() = user_id));
CREATE POLICY "resume_projects_delete_own" ON public.resume_projects FOR DELETE 
  USING (resume_id IN (SELECT id FROM public.resumes WHERE auth.uid() = user_id));

-- 8. RESUME_LANGUAGES TABLE - Languages
CREATE TABLE IF NOT EXISTS public.resume_languages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  resume_id uuid NOT NULL REFERENCES public.resumes(id) ON DELETE CASCADE,
  language text,
  proficiency text,
  order_index integer DEFAULT 0
);

ALTER TABLE public.resume_languages ENABLE ROW LEVEL SECURITY;
CREATE POLICY "resume_languages_select_own" ON public.resume_languages FOR SELECT 
  USING (resume_id IN (SELECT id FROM public.resumes WHERE auth.uid() = user_id));
CREATE POLICY "resume_languages_insert_own" ON public.resume_languages FOR INSERT 
  WITH CHECK (resume_id IN (SELECT id FROM public.resumes WHERE auth.uid() = user_id));
CREATE POLICY "resume_languages_update_own" ON public.resume_languages FOR UPDATE 
  USING (resume_id IN (SELECT id FROM public.resumes WHERE auth.uid() = user_id));
CREATE POLICY "resume_languages_delete_own" ON public.resume_languages FOR DELETE 
  USING (resume_id IN (SELECT id FROM public.resumes WHERE auth.uid() = user_id));

-- 9. RESUME_CERTIFICATIONS TABLE - Certifications
CREATE TABLE IF NOT EXISTS public.resume_certifications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  resume_id uuid NOT NULL REFERENCES public.resumes(id) ON DELETE CASCADE,
  name text,
  issuer text,
  issue_date date,
  expiration_date date,
  credential_id text,
  credential_url text,
  order_index integer DEFAULT 0
);

ALTER TABLE public.resume_certifications ENABLE ROW LEVEL SECURITY;
CREATE POLICY "resume_certifications_select_own" ON public.resume_certifications FOR SELECT 
  USING (resume_id IN (SELECT id FROM public.resumes WHERE auth.uid() = user_id));
CREATE POLICY "resume_certifications_insert_own" ON public.resume_certifications FOR INSERT 
  WITH CHECK (resume_id IN (SELECT id FROM public.resumes WHERE auth.uid() = user_id));
CREATE POLICY "resume_certifications_update_own" ON public.resume_certifications FOR UPDATE 
  USING (resume_id IN (SELECT id FROM public.resumes WHERE auth.uid() = user_id));
CREATE POLICY "resume_certifications_delete_own" ON public.resume_certifications FOR DELETE 
  USING (resume_id IN (SELECT id FROM public.resumes WHERE auth.uid() = user_id));

-- 10. RESUME_SETTINGS TABLE - Customization Settings
CREATE TABLE IF NOT EXISTS public.resume_settings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  resume_id uuid NOT NULL REFERENCES public.resumes(id) ON DELETE CASCADE UNIQUE,
  primary_color text DEFAULT '#3b82f6',
  secondary_color text DEFAULT '#8b5cf6',
  font_family text DEFAULT 'Geist',
  section_spacing integer DEFAULT 12,
  line_height numeric DEFAULT 1.5,
  custom_css text
);

ALTER TABLE public.resume_settings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "resume_settings_select_own" ON public.resume_settings FOR SELECT 
  USING (resume_id IN (SELECT id FROM public.resumes WHERE auth.uid() = user_id));
CREATE POLICY "resume_settings_insert_own" ON public.resume_settings FOR INSERT 
  WITH CHECK (resume_id IN (SELECT id FROM public.resumes WHERE auth.uid() = user_id));
CREATE POLICY "resume_settings_update_own" ON public.resume_settings FOR UPDATE 
  USING (resume_id IN (SELECT id FROM public.resumes WHERE auth.uid() = user_id));
CREATE POLICY "resume_settings_delete_own" ON public.resume_settings FOR DELETE 
  USING (resume_id IN (SELECT id FROM public.resumes WHERE auth.uid() = user_id));

-- TRIGGER: Auto-create Profile on Signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, email)
  VALUES (new.id, new.email)
  ON CONFLICT (id) DO NOTHING;
  RETURN new;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();
```

---

## How to Execute SQL in Supabase

### Method 1: Via Supabase Dashboard (Recommended)
1. Go to https://app.supabase.com
2. Select your project
3. Navigate to "SQL Editor"
4. Click "New Query"
5. Paste the entire SQL schema above
6. Click "Run"
7. Wait for confirmation

### Method 2: Via Supabase CLI
```bash
# Login to Supabase
supabase login

# Create migration from SQL file
supabase migration new resumeflow_schema

# Push migration to database
supabase db push
```

### Method 3: Using psql (Direct PostgreSQL)
```bash
# Connect to Supabase PostgreSQL directly
psql postgresql://postgres:[PASSWORD]@[DB_HOST]/postgres < schema.sql
```

---

## Quick Table Reference

| Table | Purpose | Rows Per Resume | Key Fields |
|-------|---------|-----------------|------------|
| profiles | User metadata | 1 | id, email, first_name, last_name |
| resumes | Resume metadata | N | id, user_id, title, template_id |
| resume_personal_info | Contact info | 1 | full_name, email, phone, location |
| resume_education | School records | N | school, degree, start_date, end_date |
| resume_experience | Job history | N | company, position, start_date, end_date |
| resume_skills | Technical skills | N | category, skills[] |
| resume_projects | Portfolio | N | title, technologies[], url |
| resume_languages | Languages | N | language, proficiency |
| resume_certifications | Certs | N | name, issuer, issue_date |
| resume_settings | Styling | 1 | primary_color, font_family |

---

## Key Points

✅ **All 10 tables created**
✅ **Row-Level Security enabled on all tables**
✅ **User-based data isolation via RLS policies**
✅ **Cascade delete on user deletion**
✅ **Auto-profile creation via trigger**
✅ **Timestamp tracking (created_at, updated_at)**
✅ **UUID primary keys for scalability**
✅ **Array types for skills and technologies**

---

## Frontend & Backend Separation

**BACKEND** (backend/):
- Database schema (schema.sql) ← SQL commands
- API routes for CRUD operations
- Authentication logic
- Row-Level Security helpers
- Database connection configuration

**FRONTEND** (frontend/):
- React components
- Pages and routing
- Styling and animations
- User interactions
- Form management
- PDF export UI

Both communicate via **API routes** in Next.js and **Supabase client SDK**.

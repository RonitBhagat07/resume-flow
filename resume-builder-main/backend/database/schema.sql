-- ============================================================================
-- ResumeFlow - Supabase PostgreSQL Schema
-- ============================================================================
-- This SQL creates the complete database schema for the Resume Builder SaaS
-- All tables have Row-Level Security (RLS) enabled for user data protection
-- ============================================================================

-- ============================================================================
-- 1. PROFILES TABLE - User Metadata
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  first_name text,
  last_name text,
  email text,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- RLS Policies for profiles
CREATE POLICY "profiles_select_own" ON public.profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "profiles_insert_own" ON public.profiles FOR INSERT WITH CHECK (auth.uid() = id);
CREATE POLICY "profiles_update_own" ON public.profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "profiles_delete_own" ON public.profiles FOR DELETE USING (auth.uid() = id);

-- ============================================================================
-- 2. RESUMES TABLE - Resume Metadata
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.resumes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  title text NOT NULL,
  template_id text DEFAULT 'modern',
  is_default boolean DEFAULT false,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.resumes ENABLE ROW LEVEL SECURITY;

-- RLS Policies for resumes
CREATE POLICY "resumes_select_own" ON public.resumes FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "resumes_insert_own" ON public.resumes FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "resumes_update_own" ON public.resumes FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "resumes_delete_own" ON public.resumes FOR DELETE USING (auth.uid() = user_id);

-- ============================================================================
-- 3. RESUME_PERSONAL_INFO TABLE - Personal Information Section
-- ============================================================================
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

-- Enable RLS
ALTER TABLE public.resume_personal_info ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "resume_personal_info_select_own" ON public.resume_personal_info FOR SELECT 
  USING (resume_id IN (SELECT id FROM public.resumes WHERE auth.uid() = user_id));
CREATE POLICY "resume_personal_info_insert_own" ON public.resume_personal_info FOR INSERT 
  WITH CHECK (resume_id IN (SELECT id FROM public.resumes WHERE auth.uid() = user_id));
CREATE POLICY "resume_personal_info_update_own" ON public.resume_personal_info FOR UPDATE 
  USING (resume_id IN (SELECT id FROM public.resumes WHERE auth.uid() = user_id));
CREATE POLICY "resume_personal_info_delete_own" ON public.resume_personal_info FOR DELETE 
  USING (resume_id IN (SELECT id FROM public.resumes WHERE auth.uid() = user_id));

-- ============================================================================
-- 4. RESUME_EDUCATION TABLE - Education Section
-- ============================================================================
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

-- Enable RLS
ALTER TABLE public.resume_education ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "resume_education_select_own" ON public.resume_education FOR SELECT 
  USING (resume_id IN (SELECT id FROM public.resumes WHERE auth.uid() = user_id));
CREATE POLICY "resume_education_insert_own" ON public.resume_education FOR INSERT 
  WITH CHECK (resume_id IN (SELECT id FROM public.resumes WHERE auth.uid() = user_id));
CREATE POLICY "resume_education_update_own" ON public.resume_education FOR UPDATE 
  USING (resume_id IN (SELECT id FROM public.resumes WHERE auth.uid() = user_id));
CREATE POLICY "resume_education_delete_own" ON public.resume_education FOR DELETE 
  USING (resume_id IN (SELECT id FROM public.resumes WHERE auth.uid() = user_id));

-- ============================================================================
-- 5. RESUME_EXPERIENCE TABLE - Work Experience Section
-- ============================================================================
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

-- Enable RLS
ALTER TABLE public.resume_experience ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "resume_experience_select_own" ON public.resume_experience FOR SELECT 
  USING (resume_id IN (SELECT id FROM public.resumes WHERE auth.uid() = user_id));
CREATE POLICY "resume_experience_insert_own" ON public.resume_experience FOR INSERT 
  WITH CHECK (resume_id IN (SELECT id FROM public.resumes WHERE auth.uid() = user_id));
CREATE POLICY "resume_experience_update_own" ON public.resume_experience FOR UPDATE 
  USING (resume_id IN (SELECT id FROM public.resumes WHERE auth.uid() = user_id));
CREATE POLICY "resume_experience_delete_own" ON public.resume_experience FOR DELETE 
  USING (resume_id IN (SELECT id FROM public.resumes WHERE auth.uid() = user_id));

-- ============================================================================
-- 6. RESUME_SKILLS TABLE - Skills Section
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.resume_skills (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  resume_id uuid NOT NULL REFERENCES public.resumes(id) ON DELETE CASCADE,
  category text,
  skills text[],
  order_index integer DEFAULT 0
);

-- Enable RLS
ALTER TABLE public.resume_skills ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "resume_skills_select_own" ON public.resume_skills FOR SELECT 
  USING (resume_id IN (SELECT id FROM public.resumes WHERE auth.uid() = user_id));
CREATE POLICY "resume_skills_insert_own" ON public.resume_skills FOR INSERT 
  WITH CHECK (resume_id IN (SELECT id FROM public.resumes WHERE auth.uid() = user_id));
CREATE POLICY "resume_skills_update_own" ON public.resume_skills FOR UPDATE 
  USING (resume_id IN (SELECT id FROM public.resumes WHERE auth.uid() = user_id));
CREATE POLICY "resume_skills_delete_own" ON public.resume_skills FOR DELETE 
  USING (resume_id IN (SELECT id FROM public.resumes WHERE auth.uid() = user_id));

-- ============================================================================
-- 7. RESUME_PROJECTS TABLE - Projects Section
-- ============================================================================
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

-- Enable RLS
ALTER TABLE public.resume_projects ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "resume_projects_select_own" ON public.resume_projects FOR SELECT 
  USING (resume_id IN (SELECT id FROM public.resumes WHERE auth.uid() = user_id));
CREATE POLICY "resume_projects_insert_own" ON public.resume_projects FOR INSERT 
  WITH CHECK (resume_id IN (SELECT id FROM public.resumes WHERE auth.uid() = user_id));
CREATE POLICY "resume_projects_update_own" ON public.resume_projects FOR UPDATE 
  USING (resume_id IN (SELECT id FROM public.resumes WHERE auth.uid() = user_id));
CREATE POLICY "resume_projects_delete_own" ON public.resume_projects FOR DELETE 
  USING (resume_id IN (SELECT id FROM public.resumes WHERE auth.uid() = user_id));

-- ============================================================================
-- 8. RESUME_LANGUAGES TABLE - Languages Section
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.resume_languages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  resume_id uuid NOT NULL REFERENCES public.resumes(id) ON DELETE CASCADE,
  language text,
  proficiency text,
  order_index integer DEFAULT 0
);

-- Enable RLS
ALTER TABLE public.resume_languages ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "resume_languages_select_own" ON public.resume_languages FOR SELECT 
  USING (resume_id IN (SELECT id FROM public.resumes WHERE auth.uid() = user_id));
CREATE POLICY "resume_languages_insert_own" ON public.resume_languages FOR INSERT 
  WITH CHECK (resume_id IN (SELECT id FROM public.resumes WHERE auth.uid() = user_id));
CREATE POLICY "resume_languages_update_own" ON public.resume_languages FOR UPDATE 
  USING (resume_id IN (SELECT id FROM public.resumes WHERE auth.uid() = user_id));
CREATE POLICY "resume_languages_delete_own" ON public.resume_languages FOR DELETE 
  USING (resume_id IN (SELECT id FROM public.resumes WHERE auth.uid() = user_id));

-- ============================================================================
-- 9. RESUME_CERTIFICATIONS TABLE - Certifications Section
-- ============================================================================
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

-- Enable RLS
ALTER TABLE public.resume_certifications ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "resume_certifications_select_own" ON public.resume_certifications FOR SELECT 
  USING (resume_id IN (SELECT id FROM public.resumes WHERE auth.uid() = user_id));
CREATE POLICY "resume_certifications_insert_own" ON public.resume_certifications FOR INSERT 
  WITH CHECK (resume_id IN (SELECT id FROM public.resumes WHERE auth.uid() = user_id));
CREATE POLICY "resume_certifications_update_own" ON public.resume_certifications FOR UPDATE 
  USING (resume_id IN (SELECT id FROM public.resumes WHERE auth.uid() = user_id));
CREATE POLICY "resume_certifications_delete_own" ON public.resume_certifications FOR DELETE 
  USING (resume_id IN (SELECT id FROM public.resumes WHERE auth.uid() = user_id));

-- ============================================================================
-- 10. RESUME_SETTINGS TABLE - Resume Customization Settings
-- ============================================================================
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

-- Enable RLS
ALTER TABLE public.resume_settings ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "resume_settings_select_own" ON public.resume_settings FOR SELECT 
  USING (resume_id IN (SELECT id FROM public.resumes WHERE auth.uid() = user_id));
CREATE POLICY "resume_settings_insert_own" ON public.resume_settings FOR INSERT 
  WITH CHECK (resume_id IN (SELECT id FROM public.resumes WHERE auth.uid() = user_id));
CREATE POLICY "resume_settings_update_own" ON public.resume_settings FOR UPDATE 
  USING (resume_id IN (SELECT id FROM public.resumes WHERE auth.uid() = user_id));
CREATE POLICY "resume_settings_delete_own" ON public.resume_settings FOR DELETE 
  USING (resume_id IN (SELECT id FROM public.resumes WHERE auth.uid() = user_id));

-- ============================================================================
-- 11. TRIGGER FUNCTION - Auto-create Profile on Signup
-- ============================================================================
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

-- Drop existing trigger if it exists
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;

-- Create trigger
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();

-- ============================================================================
-- END OF SCHEMA - All tables, RLS policies, and triggers created successfully
-- ============================================================================

-- ============================================================================
-- ResumeFlow - Supabase Database Setup Instructions
-- ============================================================================
-- Follow these steps to set up your database:
-- ============================================================================

-- STEP 1: Go to Supabase Dashboard
-- ├─ URL: https://app.supabase.com
-- ├─ Select your ResumeFlow project
-- └─ Navigate to SQL Editor

-- STEP 2: Create New Query
-- ├─ Click "New Query" button (top right)
-- ├─ Or click "Create a new query"
-- └─ You'll see a blank SQL editor

-- STEP 3: Copy All SQL Commands
-- ├─ Open: backend/database/schema.sql
-- ├─ Copy entire file content
-- └─ This file contains all 10 tables + RLS policies + triggers

-- STEP 4: Paste in Supabase SQL Editor
-- ├─ Paste all the SQL
-- ├─ Make sure all content is pasted
-- └─ Check for any red error indicators

-- STEP 5: Execute the Query
-- ├─ Click "Run" button (bottom right, green button)
-- ├─ Wait for execution (should complete in 5-30 seconds)
-- └─ Look for green checkmark indicating success

-- STEP 6: Verify Tables Created
-- ├─ Go to: Table Editor (left sidebar)
-- ├─ Expand: public schema
-- ├─ You should see 10 tables:
-- │  ├─ profiles
-- │  ├─ resumes
-- │  ├─ resume_personal_info
-- │  ├─ resume_education
-- │  ├─ resume_experience
-- │  ├─ resume_skills
-- │  ├─ resume_projects
-- │  ├─ resume_languages
-- │  ├─ resume_certifications
-- │  └─ resume_settings
-- └─ All tables should show RLS enabled

-- STEP 7: Enable Realtime (Optional)
-- ├─ For each table:
-- │  ├─ Click the table name
-- │  ├─ Look for "Realtime" toggle (right panel)
-- │  ├─ Enable for live updates
-- │  └─ Disable for tables you don't need realtime on
-- └─ resumes table is recommended for realtime

-- STEP 8: Configure Environment Variables
-- ├─ Copy from Supabase project settings:
-- │  ├─ NEXT_PUBLIC_SUPABASE_URL
-- │  ├─ NEXT_PUBLIC_SUPABASE_ANON_KEY
-- │  └─ SUPABASE_SERVICE_ROLE_KEY
-- ├─ Add to .env.local in frontend:
-- │  NEXT_PUBLIC_SUPABASE_URL=your-url
-- │  NEXT_PUBLIC_SUPABASE_ANON_KEY=your-key
-- │  SUPABASE_SERVICE_ROLE_KEY=your-key
-- └─ IMPORTANT: Never commit .env.local to git!

-- STEP 9: Test the Connection
-- ├─ Run frontend dev server: pnpm dev
-- ├─ Try signing up
-- ├─ Check if profile was auto-created:
-- │  ├─ Go to Supabase Table Editor
-- │  ├─ Click "profiles" table
-- │  ├─ You should see your new user profile
-- │  └─ Confirm RLS is working (can only see own data)
-- └─ If you see your profile, setup is complete!

-- STEP 10: Deploy
-- ├─ Push code to GitHub
-- ├─ Connect to Vercel
-- ├─ Set environment variables in Vercel
-- ├─ Deploy
-- └─ Test the production app

-- ============================================================================
-- TROUBLESHOOTING
-- ============================================================================

-- Issue: Permission denied / Cannot create policy
-- Solution:
--   ├─ Make sure you're signed in with admin role
--   ├─ In Supabase, click your profile → "Switch Project"
--   ├─ Ensure RLS is enabled before policies
--   └─ Try in incognito mode if issues persist

-- Issue: Tables not appearing in Table Editor
-- Solution:
--   ├─ Refresh the page (Ctrl+R or Cmd+R)
--   ├─ Check SQL Editor output for errors
--   ├─ Expand "public" schema in left sidebar
--   └─ Look for the tables there

-- Issue: "CREATE POLICY" fails
-- Solution:
--   ├─ Ensure table RLS is enabled first
--   ├─ Drop existing policies: DROP POLICY IF EXISTS...
--   ├─ Re-run the SQL
--   └─ Check policy names for duplicates

-- Issue: Trigger not creating profiles on signup
-- Solution:
--   ├─ Verify trigger exists:
--   │  └─ SELECT * FROM pg_trigger WHERE relname = 'on_auth_user_created';
--   ├─ Check function exists
--   ├─ Manually test: INSERT INTO profiles VALUES(...)
--   └─ Check auth.users table for new signups

-- ============================================================================
-- DATABASE SCHEMA SUMMARY
-- ============================================================================

-- Total Tables: 10
-- All with Row-Level Security (RLS): YES
-- Primary Key Type: UUID
-- Cascade Delete: YES
-- Timestamps: created_at, updated_at on most tables
-- Auto-create Profile Trigger: YES

-- Table Hierarchy:
--   auth.users (Supabase built-in)
--   ├─ profiles (1:1 relationship)
--   └─ resumes (1:many)
--      ├─ resume_personal_info (1:1)
--      ├─ resume_education (1:many)
--      ├─ resume_experience (1:many)
--      ├─ resume_skills (1:many)
--      ├─ resume_projects (1:many)
--      ├─ resume_languages (1:many)
--      ├─ resume_certifications (1:many)
--      └─ resume_settings (1:1)

-- ============================================================================
-- SECURITY NOTES
-- ============================================================================

-- Row-Level Security (RLS):
-- ├─ Enforced at database level
-- ├─ Users can only see their own data
-- ├─ No additional app-level security needed
-- ├─ Policies use auth.uid() function
-- └─ Cascade delete prevents orphaned records

-- Best Practices:
-- ├─ NEVER select sensitive data in frontend
-- ├─ Always use authenticated queries
-- ├─ Trust database RLS, don't duplicate in app
-- ├─ Use service role key only on backend
-- ├─ Use anon key in frontend (safe)
-- └─ Keep both keys in environment variables

-- ============================================================================
-- NEXT STEPS
-- ============================================================================

-- After SQL Setup:
-- 1. Verify all tables created ✓
-- 2. Set environment variables ✓
-- 3. Run frontend dev server
-- 4. Test signup flow
-- 5. Check if profiles auto-created
-- 6. Test resume creation
-- 7. Deploy to production

-- For Questions:
-- ├─ SQL Schema: backend/database/schema.sql
-- ├─ Setup Guide: backend/database/SETUP_GUIDE.md
-- ├─ Migrations: backend/database/migrations/
-- ├─ Supabase Docs: https://supabase.com/docs
-- └─ Project README: frontend/README.md and backend/README.md

-- ============================================================================

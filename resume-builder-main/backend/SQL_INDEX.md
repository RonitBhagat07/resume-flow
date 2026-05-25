# Backend - SQL Commands Index

Complete guide to all SQL files and commands used in ResumeFlow backend.

## File Locations

### Primary SQL Schema
**File:** `backend/database/schema.sql`
- Complete database schema
- 10 PostgreSQL tables
- 40+ Row-Level Security (RLS) policies  
- Auto-create profile trigger on signup
- Well-commented and organized
- **Status:** Ready to copy-paste into Supabase
- **Lines:** ~300 lines of SQL

### Setup Instructions
**File:** `backend/database/SETUP_GUIDE.md`
- Step-by-step Supabase setup (10 steps)
- How to copy and paste SQL
- Troubleshooting guide
- Security notes
- Verification steps
- Environment variables guide

### Database Documentation
**File:** `backend/database/README.md`
- Complete database documentation
- Schema descriptions for all 10 tables
- RLS explanation
- How to use the SQL
- Troubleshooting section
- Performance notes
- Additional resources

### Migration Tracking
**File:** `backend/database/migrations/001_initial_schema.md`
- Documents the initial migration
- Created date: 2026-05-25
- Status: Applied

## SQL Command Summary

### Total Tables Created: 10

```sql
1. profiles              -- User metadata
2. resumes              -- Resume records
3. resume_personal_info -- Contact information
4. resume_education     -- Education history
5. resume_experience    -- Work experience
6. resume_skills        -- Technical skills
7. resume_projects      -- Portfolio projects
8. resume_languages     -- Languages spoken
9. resume_certifications-- Credentials
10. resume_settings     -- Customization
```

### Total RLS Policies: 40+

```
Each table has 4 policies:
- SELECT: View own data
- INSERT: Create own data
- UPDATE: Edit own data
- DELETE: Remove own data

Total: 10 tables × 4 policies = 40 policies
```

### Total Triggers: 1

```sql
on_auth_user_created -- Auto-creates profile when user signs up
```

## How to Use

### Option 1: Copy from schema.sql (Recommended)

1. **Open the file**
   ```
   backend/database/schema.sql
   ```

2. **Copy all content**
   ```bash
   # On Mac
   cat backend/database/schema.sql | pbcopy
   
   # On Linux
   cat backend/database/schema.sql | xclip -selection clipboard
   
   # On Windows (PowerShell)
   Get-Content backend/database/schema.sql | Set-Clipboard
   ```

3. **Paste into Supabase**
   - Go to: https://app.supabase.com
   - Select your project
   - SQL Editor → New Query
   - Paste (Ctrl+V)
   - Run (green button)

4. **Wait for success**
   - Should complete in 5-30 seconds
   - Look for green checkmark

### Option 2: Follow SETUP_GUIDE.md

1. Open `backend/database/SETUP_GUIDE.md`
2. Follow 10-step instructions
3. Includes troubleshooting

### Option 3: Read Complete Docs

For detailed information:
1. Read `backend/database/README.md`
2. Explains every table
3. Security concepts
4. Verification steps

## SQL Structure

### File: schema.sql

#### Section 1: Profiles Table (Lines 1-40)
```sql
-- Creates user profile metadata
-- Links to auth.users via UUID
-- Auto-populated on signup
-- RLS: Users see only own profile
```

#### Section 2: Resumes Table (Lines 41-80)
```sql
-- Resume records and metadata
-- Links profiles to resumes
-- Stores template selection
-- RLS: Users see only own resumes
```

#### Section 3-10: Resume Sections (Lines 81-250)
```sql
-- Individual sections for each resume:
-- - Personal Info (header/contact)
-- - Education (schools)
-- - Experience (jobs)
-- - Skills (technical skills)
-- - Projects (portfolio)
-- - Languages (languages spoken)
-- - Certifications (credentials)
-- - Settings (customization)

-- Each has:
-- - UUID primary key
-- - Foreign key to resumes
-- - Order index for sorting
-- - RLS for user isolation
```

#### Section 11: Trigger (Lines 251-300)
```sql
-- Function: handle_new_user()
-- Trigger: on_auth_user_created
-- Action: Auto-create profile when user signs up
-- Security: DEFINER function (admin privileges)
```

## Security Details

### Row-Level Security (RLS)

Every table has RLS enabled:

```sql
ALTER TABLE public.table_name ENABLE ROW LEVEL SECURITY;
```

Policies on each table:

```sql
-- SELECT: Can only view own data
CREATE POLICY "table_select_own" ON public.table_name 
FOR SELECT USING (auth.uid() = user_id);

-- INSERT: Can only insert own data
CREATE POLICY "table_insert_own" ON public.table_name 
FOR INSERT WITH CHECK (auth.uid() = user_id);

-- UPDATE: Can only update own data
CREATE POLICY "table_update_own" ON public.table_name 
FOR UPDATE USING (auth.uid() = user_id);

-- DELETE: Can only delete own data
CREATE POLICY "table_delete_own" ON public.table_name 
FOR DELETE USING (auth.uid() = user_id);
```

### Cascade Delete

When a user is deleted:
```sql
ON DELETE CASCADE
```

- User deleted from auth.users
- Profile automatically deleted
- All resumes automatically deleted
- All resume sections automatically deleted
- No orphaned records

## Verification Checklist

After running schema.sql, verify:

- [ ] All 10 tables created
- [ ] RLS enabled on all tables
- [ ] All RLS policies created
- [ ] Trigger created
- [ ] Function created
- [ ] Can sign up
- [ ] Profile auto-created on signup
- [ ] Can create resume
- [ ] Can only see own data
- [ ] Cannot see other users' data

## Troubleshooting Commands

### Check if tables exist
```sql
SELECT table_name FROM information_schema.tables 
WHERE table_schema = 'public';
```

### Check if RLS is enabled
```sql
SELECT schemaname, tablename, rowsecurity 
FROM pg_tables 
WHERE schemaname = 'public';
```

### Check if policies exist
```sql
SELECT policyname, tablename FROM pg_policies 
WHERE schemaname = 'public';
```

### Check if trigger exists
```sql
SELECT * FROM pg_trigger 
WHERE relname = 'on_auth_user_created';
```

### Check if function exists
```sql
SELECT * FROM pg_proc 
WHERE proname = 'handle_new_user';
```

### Manually test RLS
```sql
-- As authenticated user
SELECT * FROM profiles; -- Should see own profile

-- Try to select all
SELECT * FROM profiles WHERE true; -- RLS prevents this

-- Insert own profile
INSERT INTO profiles (id, email) 
VALUES (current_user_id(), 'test@example.com');
```

## Database Schema Statistics

```
Total Lines of SQL:        ~300 lines
Total Tables:              10
Total Columns:             60+
Total RLS Policies:        40+
Total Triggers:            1
Total Functions:           1
Primary Key Type:          UUID (all tables)
Foreign Keys:              20+
Cascade Deletes:           20+
Indexes (auto):            30+ (PKs + FKs)
```

## Files in backend/database

```
backend/database/
├── schema.sql                    [305 lines]
│   └─ Complete SQL schema
│
├── SETUP_GUIDE.md                [181 lines]
│   └─ 10-step setup instructions
│
├── README.md                     [353 lines]
│   └─ Complete documentation
│
├── SQL_INDEX.md                  [This file]
│   └─ Index of all SQL files
│
└── migrations/
    └── 001_initial_schema.md     [20 lines]
        └─ Migration tracking
```

## Quick Links

- **Run SQL:** Copy `schema.sql` → Supabase SQL Editor → Run
- **Setup Help:** Read `SETUP_GUIDE.md`
- **Learn More:** Read `README.md`
- **Track Changes:** See `migrations/`

## Environment Variables

After running SQL, add to `.env.local`:

```
NEXT_PUBLIC_SUPABASE_URL=your-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-key
SUPABASE_SERVICE_ROLE_KEY=your-key
```

## Next Steps

1. ✅ Copy schema.sql
2. ✅ Run in Supabase
3. ✅ Verify tables created
4. ✅ Set environment variables
5. ✅ Test signup
6. ✅ Deploy

## Support

- Questions about SQL → See `README.md`
- Setup issues → See `SETUP_GUIDE.md`
- Add new tables → Create migration in `migrations/`
- Change schema → Document in `migrations/`

---

Last Updated: May 25, 2026
Version: 1.0
Status: Production Ready ✓

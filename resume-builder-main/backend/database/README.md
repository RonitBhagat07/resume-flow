# Backend Database - ResumeFlow

Complete SQL database schema and setup instructions for ResumeFlow Resume Builder.

## Quick Start

### 1. Get the SQL Command
```
Location: backend/database/schema.sql
Content: 10 tables + RLS policies + triggers
```

### 2. Run in Supabase
1. Go to: https://app.supabase.com
2. Select your project
3. SQL Editor → New Query
4. Copy entire content from `schema.sql`
5. Paste → Run

### 3. Verify Setup
- Check Supabase Table Editor
- All 10 tables should be visible
- RLS should be enabled on each

## Database Files

```
backend/database/
├── schema.sql                 # Complete SQL schema (10 tables)
├── SETUP_GUIDE.md            # Step-by-step setup instructions
├── README.md                 # This file
└── migrations/
    └── 001_initial_schema.md # Migration tracking
```

## SQL Commands Location

### Main Schema File
**File:** `backend/database/schema.sql`
**Content:** 
- 10 PostgreSQL tables
- 40+ Row-Level Security (RLS) policies
- Auto-create profile trigger
- All comments and documentation

### Setup Instructions
**File:** `backend/database/SETUP_GUIDE.md`
**Content:**
- 10-step setup process
- Troubleshooting guide
- Security notes
- Verification steps

## Database Schema (10 Tables)

### 1. profiles
User profile metadata
```sql
id (UUID) → references auth.users(id)
first_name, last_name, email
created_at, updated_at
RLS: ✓ Enabled (user can only see own profile)
```

### 2. resumes
Resume metadata and references
```sql
id (UUID) PRIMARY KEY
user_id (UUID) → references auth.users(id)
title (TEXT)
template_id (TEXT) - default: 'modern'
is_default (BOOLEAN)
created_at, updated_at
RLS: ✓ Enabled (user can only see own resumes)
```

### 3. resume_personal_info
Contact information section
```sql
id (UUID) PRIMARY KEY
resume_id (UUID) → references resumes(id)
full_name, email, phone, location
summary, website, linkedin, github
RLS: ✓ Enabled
```

### 4. resume_education
Education history section
```sql
id (UUID) PRIMARY KEY
resume_id (UUID) → references resumes(id)
school, degree, field_of_study
start_date, end_date
currently_studying (BOOLEAN)
description, order_index
RLS: ✓ Enabled
```

### 5. resume_experience
Work experience section
```sql
id (UUID) PRIMARY KEY
resume_id (UUID) → references resumes(id)
company, position, employment_type
location, start_date, end_date
currently_working (BOOLEAN)
description, order_index
RLS: ✓ Enabled
```

### 6. resume_skills
Technical skills section
```sql
id (UUID) PRIMARY KEY
resume_id (UUID) → references resumes(id)
category (TEXT)
skills (TEXT[] array)
order_index (INTEGER)
RLS: ✓ Enabled
```

### 7. resume_projects
Portfolio projects section
```sql
id (UUID) PRIMARY KEY
resume_id (UUID) → references resumes(id)
title, description
technologies (TEXT[] array)
start_date, end_date, url
order_index (INTEGER)
RLS: ✓ Enabled
```

### 8. resume_languages
Languages section
```sql
id (UUID) PRIMARY KEY
resume_id (UUID) → references resumes(id)
language (TEXT)
proficiency (TEXT)
order_index (INTEGER)
RLS: ✓ Enabled
```

### 9. resume_certifications
Credentials section
```sql
id (UUID) PRIMARY KEY
resume_id (UUID) → references resumes(id)
name, issuer
issue_date, expiration_date
credential_id, credential_url
order_index (INTEGER)
RLS: ✓ Enabled
```

### 10. resume_settings
Customization settings
```sql
id (UUID) PRIMARY KEY
resume_id (UUID) → references resumes(id) UNIQUE
primary_color (TEXT) - default: '#3b82f6'
secondary_color (TEXT) - default: '#8b5cf6'
font_family (TEXT) - default: 'Geist'
section_spacing (INTEGER) - default: 12
line_height (NUMERIC) - default: 1.5
custom_css (TEXT)
RLS: ✓ Enabled
```

## Row-Level Security (RLS)

### What is RLS?
Database-level security that ensures users can only access their own data.

### How It Works
1. User signs in → Gets unique user ID (auth.uid())
2. Database query runs → RLS policy checks auth.uid()
3. Only matching rows returned → User only sees own data
4. Enforced by database, not app code → Cannot be bypassed

### RLS Policies Created

For each table:
- SELECT: `auth.uid() = user_id` or similar
- INSERT: Only own data can be inserted
- UPDATE: Only own data can be updated
- DELETE: Only own data can be deleted

### Security Benefits
- Users cannot see other users' resumes
- No SQL injection vulnerabilities
- Enforced at database level
- No additional app-level security needed

## How to Use the SQL

### Option 1: Copy-Paste (Recommended)
1. Open `backend/database/schema.sql`
2. Copy all content (Ctrl+A, Ctrl+C)
3. Go to Supabase SQL Editor
4. Create New Query
5. Paste (Ctrl+V)
6. Run (green button)
7. Wait for success ✓

### Option 2: Through Supabase UI
1. Go to Supabase Dashboard
2. SQL Editor → Migrations
3. Create new migration
4. Copy-paste schema.sql content
5. Apply migration

### Option 3: Using Supabase CLI
```bash
supabase db push
# Requires supabase CLI installed locally
```

## Verification

After running the SQL, verify:

1. Check tables exist
   ```
   Supabase → Table Editor
   Should show 10 tables
   ```

2. Verify RLS is enabled
   ```
   Click any table → Row Level Security section
   Should show "Enabled" with policy list
   ```

3. Test trigger
   ```
   Sign up in the app
   Check if profile was auto-created in Supabase
   ```

4. Test RLS
   ```
   Create a resume
   Sign in with different account
   Verify you cannot see other user's resume
   ```

## Troubleshooting

### Issue: "Permission denied while creating policy"
**Solution:**
- Make sure you're using admin role in Supabase
- Ensure RLS is enabled before creating policies
- Try in incognito browser

### Issue: Tables not appearing
**Solution:**
- Refresh page (Ctrl+R)
- Expand "public" schema
- Check SQL Editor for error messages
- Try running schema.sql again

### Issue: Profile not auto-created on signup
**Solution:**
- Check trigger exists: `SELECT * FROM pg_trigger WHERE relname = 'on_auth_user_created'`
- Verify function exists in Functions section
- Manual test: Insert into profiles manually
- Check auth.users table for new users

### Issue: Cannot insert data - "RLS policy denies access"
**Solution:**
- Make sure user is authenticated
- Verify user_id matches auth.uid()
- Check RLS policies are correct
- Try with service role key (for testing only)

## Environment Variables

Required in frontend `.env.local`:

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

Get these from:
1. Supabase Dashboard
2. Project Settings → API
3. Copy the keys
4. Add to `.env.local`

## Migrations

Database changes are tracked in:
```
backend/database/migrations/
```

Current migrations:
- `001_initial_schema.md` - Initial 10-table schema

To add new migrations:
1. Create new file: `002_new_feature.md`
2. Add SQL content
3. Test in development
4. Document the change
5. Apply in production

## Database Backup

Always backup before making changes:

1. In Supabase Dashboard
2. Go to Database → Backups
3. Create manual backup
4. Backups auto-created daily

## Performance Notes

### Indexes
- UUID primary keys indexed by default
- Foreign keys indexed automatically
- Consider adding indexes for frequently queried fields

### Query Optimization
- RLS policies are efficient
- Use indexed columns in WHERE clauses
- Batch operations when possible

## Additional Resources

- [Supabase Documentation](https://supabase.com/docs)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [Row Level Security Guide](https://supabase.com/docs/guides/auth/row-level-security)
- [Database Concepts](https://supabase.com/docs/guides/database)

## Support

For issues:
1. Check SETUP_GUIDE.md Troubleshooting section
2. Read SQL comments in schema.sql
3. Check Supabase docs
4. Search GitHub issues
5. Ask in ResumeFlow issues

---

Last Updated: May 25, 2026
Version: 1.0
Status: Production Ready ✓

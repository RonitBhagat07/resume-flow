# Backend SQL Commands - Complete & Organized

All Supabase SQL commands for ResumeFlow have been extracted, organized, and documented in the backend folder.

## Quick Access

**Location:** `backend/database/schema.sql`
**Copy this file to run in Supabase SQL Editor**

## Files Created

```
backend/
├── SQL_INDEX.md                    # Main index (read this first)
├── database/
│   ├── schema.sql                 # The SQL command (copy-paste)
│   ├── SETUP_GUIDE.md            # 10-step setup
│   ├── README.md                 # Complete documentation
│   └── migrations/
│       └── 001_initial_schema.md  # Migration tracking
```

## What's in schema.sql

- 10 PostgreSQL tables (305 lines of SQL)
- 40+ Row-Level Security (RLS) policies
- 1 auto-create profile trigger
- All comments and documentation
- Ready to copy-paste into Supabase

## How to Use

1. Open: `backend/database/schema.sql`
2. Copy all content
3. Go to Supabase SQL Editor
4. Paste content
5. Click Run
6. Done! All tables created ✓

## Database Tables (10 Total)

```
1. profiles              - User metadata (auto-created)
2. resumes              - Resume records
3. resume_personal_info - Contact information
4. resume_education     - Education history
5. resume_experience    - Work experience
6. resume_skills        - Technical skills
7. resume_projects      - Portfolio projects
8. resume_languages     - Languages spoken
9. resume_certifications - Credentials
10. resume_settings     - Customization
```

All tables have:
- Row-Level Security (RLS) enabled
- User-based data isolation
- UUID primary keys
- Cascade delete enabled

## Documentation

- **backend/SQL_INDEX.md** - Complete index of all SQL files
- **backend/database/SETUP_GUIDE.md** - Step-by-step setup
- **backend/database/README.md** - Database documentation
- **backend/database/schema.sql** - The actual SQL

## Setup Instructions

See: `backend/database/SETUP_GUIDE.md` (10 steps)

Key steps:
1. Copy `schema.sql`
2. Paste in Supabase SQL Editor
3. Run the query
4. Verify tables created
5. Set environment variables

## Verification

After running SQL:
- All 10 tables should appear in Supabase Table Editor
- RLS should show "Enabled" on each table
- Try signing up to test auto-create profile trigger

## Security

All data is protected by:
- Row-Level Security at database level
- Users can only see their own data
- Enforced by Supabase (cannot be bypassed)
- 40+ RLS policies total

## Files Summary

| File | Lines | Purpose |
|------|-------|---------|
| schema.sql | 305 | Copy this into Supabase |
| SETUP_GUIDE.md | 181 | How to set up |
| README.md | 353 | Database docs |
| SQL_INDEX.md | 348 | Index of all files |

Total: 1,187 lines of SQL and documentation

## Production Ready

✓ All SQL commands extracted
✓ Organized in backend folder
✓ Well documented
✓ Ready to deploy
✓ Security best practices included

---

Next Step: Copy `backend/database/schema.sql` → Run in Supabase

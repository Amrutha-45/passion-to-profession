# Passion to Profession (P2P)

A career discovery and job matching platform for students, connected to **Supabase Auth** and **PostgreSQL** with Row Level Security (RLS).

## Features
- **Student Authentication**: Email/password Sign Up (Full Name, Email, Password, Phone Number, College Name) and Sign In via Supabase Auth with persistent sessions, email verification support, and Logout.
- **Student Dashboard**: Personalized welcome banner, Passion Test status, and matched Recommended Jobs.
- **Passion Test**: 7 everyday visual questions with 4 illustrated/photographic options per question, progress bar, Previous/Next/Submit navigation, and Supabase storage (`passion_test_responses` & `passion_results`).
- **Recommended Jobs Portal**: Matches jobs to the student's passion result, persists matches/saves/applications in `job_matches`, and supports search + Location, Job Type, Experience, and Salary filters.
- **My Profile**: Loads and updates the student's profile (`full_name`, `email`, `phone`, `college_name`, `identified_passion`, `interests`) in the Supabase `profiles` table, plus saved passion test results.

## Supabase Setup
1. Create a project in [Supabase](https://supabase.com).
2. Open **SQL Editor → New query**, paste the contents of [`supabase/schema.sql`](supabase/schema.sql), and click **Run**.
3. Go to **Authentication → Providers → Email**:
   - Ensure **Enable Email provider** is turned on.
   - Turn **OFF** **Confirm email** so students can register and sign in immediately without an email verification link.
4. Copy `.env.example` to `.env` and add your **Project URL** and **Anon / Publishable key** (never use the `service_role` key in frontend code):
   ```env
   VITE_SUPABASE_URL=https://your-project-id.supabase.co
   VITE_SUPABASE_ANON_KEY=your-public-anon-key
   ```

## Run Locally
```bash
npm install
npm run dev
```

## Production Build
```bash
npm run build
```

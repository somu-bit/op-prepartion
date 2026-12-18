# POLICE ACADEMY ODIA — My Constable Mission

A first working build of an Odia-first study platform for the Odisha Police Constable (Civil) written examination.

## Open the browser demo

Open the project-root `demo.html` in Chrome, Edge or Firefox. It is a self-contained demonstration and does not need Node.js or an account. It is intentionally kept out of the production Vite build because its local sample answer keys are visible by design.

**Demo mode is local to that browser.** Its progress is stored in the browser's LocalStorage. It is not cloud-synced, does not create a real student account and should not be used as the permanent record of study progress.

## Run the React + Supabase application

Requirements: Node.js 20+ and npm.

1. Create a Supabase project.
2. Copy `.env.example` to `.env` in this project root.
3. In `.env`, set:

   ```env
   VITE_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
   VITE_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_PUBLIC_KEY
   ```

4. In Supabase → SQL Editor, run `supabase/migrations/001_initial_schema.sql` first.
5. Then run `supabase/seed.sql` to load the six starter lessons and original practice questions.
6. In Supabase → Authentication → URL Configuration, add your local and deployed URLs to the allowed redirect URLs. For local development use `http://localhost:5173/reset-password`.
7. From this directory run:

   ```bash
   npm install
   npm run dev
   ```

8. Open the local URL printed by Vite (normally `http://localhost:5173`).

The browser application uses Supabase Authentication and PostgreSQL RLS for real accounts. The public anon key is intended for browser use; **never put a Supabase `service_role` key in `.env` or frontend code.**

### Assign the first administrator

Do not add an Admin option to public signup. After a trusted user has registered, run this query in the Supabase SQL Editor, replacing the email:

```sql
insert into public.user_roles (user_id, role)
select id, 'admin'
from auth.users
where email = 'your-admin-email@example.com'
on conflict (user_id) do update set role = 'admin';
```

Admin access is checked against the `user_roles` table and protected by database RLS. Students cannot grant themselves the role through signup.

## What is implemented in this build

- Responsive academy landing page, student registration/login forms, forgot-password flow and reset-password page.
- Supabase Auth integration, profile and student/admin role lookup, protected student/admin routes.
- Beginner lesson reader with Odia-first explanation, English explanation, definitions, solved examples and common mistakes.
- Six starter lesson packs: Odia words, English vocabulary, Odisha introductory GK, number system, number series and computer fundamentals.
- Basic/intermediate/advanced sample practice, topic assessment and a 70% pass threshold.
- Server-side scoring RPC: the cloud client submits question text and selected option only; answer keys stay protected in the database.
- Cloud-saved lesson status, checked attempts, mistake records, bookmarks, study sessions, daily planner tasks and daily study goal.
- Short 18-question / 20-minute sample mock with navigation, mark-for-review, timer, auto-submit and +1/−0.25 scoring.
- Student dashboard, revision notebook, planner, analytics and a role-protected admin dashboard with announcement publishing.
- Supabase migration with relational tables, indexes, auth signup trigger, RLS policies and seed content.

## Scope limitations — not yet a complete coaching institute

This is a functional starter MVP, not the complete production platform described in the original master prompt. The following still require implementation/content work:

- The full official syllabus is listed, but only the six starter lessons above have full lesson content and sample questions. Each starter practice level currently has three questions (not ten).
- The assessment for a starter lesson uses its nine authored sample questions.
- The mock screen is a short 18-question practice mock, not the full 100-question / 120-minute official-length mock.
- The admin dashboard currently supports basic reporting and announcements. Full visual CRUD editors for subjects, chapters, lessons, question banks, examinations, videos, current affairs, and student suspension are not complete.
- YouTube/video recommendations and current-affairs articles are intentionally not seeded with unverified links or fabricated updates.
- AI teacher integration, full analytics/report exports, reminders, achievement automation, advanced spaced repetition, backup/restore and a formal security test suite remain future work.
- Supabase cloud login, email verification, password reset and cross-device persistence become active only after you configure your own Supabase project and allowed redirect URLs.

No sample records are presented as real registered students or verified previous-year questions. Starter questions are original academy practice questions.

## 2026 examination reference used for the starter curriculum

The curriculum is based on Advertisement No. 01-CRE-2026/OUSSSC, dated 23 October 2026, including its scheme of examination and Annexure-I indicative syllabus. The common written paper is described as 100 MCQs for 100 marks in 120 minutes, with +1 for a correct answer, −0.25 for a wrong answer and zero for an unattempted answer. The notice does not prescribe a fixed subject-wise question split. Check the [OUSSSC official portal](https://ousssc.odisha.gov.in) for later corrigenda or updates before relying on a recruitment detail.

The notification PDF used for curriculum research was available via a third-party mirror; the notice itself identifies OUSSSC. The official portal above is provided for confirmation of any later amendment.

## Project structure

```text
police-academy-odia/
├── demo.html
├── index.html
├── .env.example
├── src/
│   ├── components/
│   ├── context/
│   ├── data/curriculum.js
│   ├── lib/
│   └── pages/
└── supabase/
    ├── migrations/001_initial_schema.sql
    └── seed.sql
```

## Build / deployment

After configuring Supabase, run `npm run build`. Deploy the generated `dist/` directory to Vercel or Netlify. Set the same two Vite environment variables in the hosting provider and configure the deployed domain as an allowed Supabase Auth redirect URL. A public deployment is not included in this handoff because no hosting account or Supabase project credentials were provided.

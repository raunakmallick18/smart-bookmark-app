# SmartMarks - Intelligent Bookmark Manager

A high-fidelity prototype of a smart bookmarking application.

## Features

- **Google OAuth Login**: Secure authentication flow (simulated).
- **Real-time Sync**: Bookmarks update across devices instantly (simulated).
- **Private Collections**: Each user has their own isolated list.
- **Modern UI**: Glassmorphism design system with smooth animations.

## Tech Stack (Prototype)

- **Frontend**: React, Vite, Tailwind CSS v4
- **State**: React Context (simulating Supabase Realtime)
- **Routing**: Wouter
- **Icons**: Lucide React
- **Animation**: Framer Motion

## Graduation to Full Stack

To move this to production with Next.js and Supabase:

1.  **Initialize Next.js App**: `npx create-next-app@latest smart-marks`
2.  **Setup Supabase**: Create a new project at supabase.com
3.  **Database Schema**:

```sql
create table profiles (
  id uuid references auth.users not null primary key,
  email text,
  full_name text,
  avatar_url text,
  updated_at timestamp with time zone
);

create table bookmarks (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users not null,
  title text,
  url text not null,
  favicon text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table bookmarks enable row level security;

create policy "Users can view own bookmarks" on bookmarks
  for select using (auth.uid() = user_id);

create policy "Users can insert own bookmarks" on bookmarks
  for insert with check (auth.uid() = user_id);

create policy "Users can delete own bookmarks" on bookmarks
  for delete using (auth.uid() = user_id);
```

4.  **Migrate Components**: Copy `client/src/components` to the Next.js `components` folder.
5.  **Replace Store**: Replace `store.tsx` with Supabase Client queries.

## Vercel Deployment

1.  Push to GitHub.
2.  Import project in Vercel.
3.  Add Supabase Environment Variables (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`).
4.  Deploy.

# Turning on NEXORA accounts (Supabase, free tier)

Until these steps are done, NEXORA still works: profiles are saved in each visitor's browser.

1. **Create a project.** Go to https://supabase.com, sign up (free, no card), and click *New project*.
   Name it `nexora`, choose a strong database password (save it somewhere safe), and pick the region *West EU (London)*.
2. **Create the profiles table.** In the project: *SQL Editor → New query*, paste everything from
   `supabase/schema.sql`, and click *Run*.
3. **Set the site address.** *Authentication → URL Configuration*:
   - Site URL: `https://nexora-news-nu.vercel.app`
   - Redirect URLs: add `https://nexora-news-nu.vercel.app/**` and `http://localhost:3000/**`
4. **Copy two values.** *Project Settings → API Keys* (or *Connect*):
   - Project URL, e.g. `https://abcd1234.supabase.co`
   - Publishable key (starts with `sb_publishable_`). This key is safe to use in the browser.
     Never use the *secret* / `service_role` key in NEXORA.
5. **Add them to Vercel.** Vercel → project *nexora-news* → *Settings → Environment Variables*, for all environments:
   - `NEXT_PUBLIC_SUPABASE_URL` = the Project URL
   - `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` = the publishable key

   Then *Deployments → ⋯ → Redeploy*.
6. For local development, put the same two lines in a `.env.local` file (it is git-ignored).

Optional: *Authentication → Sign In / Providers → Email*: turning off "Confirm email" lets people sign in
straight away. Supabase's built-in email service only sends a few emails per hour, so confirmation emails
can be slow on the free tier.

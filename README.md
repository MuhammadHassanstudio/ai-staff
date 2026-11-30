# AI Staff — website files

Static website for AI Staff, a voice receptionist service for independent US dental and medical clinics. This is the complete current version of the site (all pages, demo, calculator, pricing, FAQ, blog, playbooks, legal pages, FormSubmit demo form, browser voice demo).

## Files

- `index.html` — the whole site (all pages, hash routes like `#/demo`, `#/pricing`)
- `styles.css` — all styling
- `app.js` — all behaviour (router, calculator, demo, voice demo, form)
- No build step. No framework. Just upload these files.

## Deploy on Vercel (static)

1. Upload these files to a GitHub repo (all files at the repo root, `index.html` at the root).
2. In Vercel: Add New Project → Import the repo.
3. Framework Preset: **Other**. No build command, no output directory change. Deploy.

Note: Vercel's free Hobby plan is for personal, non-commercial use only. AI Staff is a business that will take payments, so the honest recommendation is Netlify instead (its free plan allows commercial use). The same files deploy on Netlify the same way: drag the folder onto Netlify Drop, or connect the repo.

## Deploy on Netlify (recommended)

1. Upload these files to a GitHub repo (all files at the repo root).
2. In Netlify: Add new site → Import an existing project → pick the repo. Build command: none. Publish directory: `.` (the repo root). Deploy.

## GitHub Pages

1. Upload these files to a repo (root).
2. Repo Settings → Pages → Source: Deploy from a branch → branch `main`, folder `/ (root)`. Save.

## What works after deploy

- Demo form posts to FormSubmit and lands in `aistaff.clinic@gmail.com`. First real submission triggers a one-time activation email to that inbox; click its link once or deliveries stay held.
- Browser voice demo on the Demo page (Chrome/Edge full, Safari partial, Firefox typed fallback).
- Calculator, pricing, FAQ, blog, playbooks, legal pages all work from the single file.

## What is NOT connected yet

- No live Vapi phone demo yet (needs a Vapi account).
- No booking calendar yet (Google Calendar appointment schedule, planned).
- No payment checkout on the site (payments go through Payoneer payment-request emails).
- No backend database yet (Netlify + Supabase planned).
- No custom domain yet (buy `aistaff.clinic` from the first $199 pilot, about $10-12/year).

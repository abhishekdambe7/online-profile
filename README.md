# Abhishek Dambe Portfolio

A production-ready Next.js portfolio for a senior React.js / TypeScript frontend developer.

## Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

## Scripts

- `npm run dev` - start the development server
- `npm run build` - create a production build
- `npm run start` - serve the production build
- `npm run lint` - run ESLint
- `npm run typecheck` - run TypeScript validation
- `npm run format` - format source files

## Edit content

Typed content lives in `src/data`:

- `profile.ts` - name, title, links, location, availability
- `experience.ts` - work history
- `skills.ts` - skill groups
- `projects.ts` - case studies and project links
- `education.ts` - education and certifications

Set `showPhone: true` in `profile.ts` to show the phone number.

## TODO placeholders

- Add `/public/Abhishek_Dambe_Resume.pdf` with the real resume.
- Replace placeholder GitHub and personal-project links.
- Add real project metrics and outcomes where available.
- Add an optional profile photo or project imagery.
- Add `NEXT_PUBLIC_SITE_URL` and Resend environment variables for deployment.
- TODO: add real metric appears intentionally in the personal-project card.

## Contact form

The `/api/contact` route validates and sanitizes submissions, applies a basic per-IP limit, and shows a honeypot field. Configure `RESEND_API_KEY` and `RESEND_FROM_EMAIL` to deliver submissions through Resend to `CONTACT_TO_EMAIL` (defaults to `abhishek.dambe.work@gmail.com`). Use a sender address verified with Resend. Without a key, the route returns a configuration error instead of indicating that email was sent.

## Deploy

Deploy to Vercel, configure the variables in `.env.example`, and set `NEXT_PUBLIC_SITE_URL` to the production domain.

# David Ogik, portfolio

My portfolio site: [david-ogik-portfolio.vercel.app](https://david-ogik-portfolio.vercel.app)

Built with Next.js, React, TypeScript and Tailwind CSS, and hosted on Vercel. The colours come from the shirt in my portrait, and the burger on the home page comes from [Sixfold](https://github.com/David-Samson401/sixfold-burger), my 3D restaurant site.

## Run it

```bash
pnpm install
pnpm dev
```

## Where things are

- `lib/data/project.ts`: the projects and their case studies, in the order they appear
- `lib/site.ts`: links and contact details
- `components/ExplodedBurger.tsx`: the burger and its slider; the movement is in `app/globals.css`
- `app/api/contact/route.ts`: sends the contact form

## Settings

| Variable | What it does |
| --- | --- |
| `RESEND_API_KEY` | Sends contact form messages. Without it, visitors are told their message wasn't sent. |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Shows an email link. Without it, the site links to the contact form. |

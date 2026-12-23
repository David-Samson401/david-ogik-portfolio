# David Ogik's portfolio

My portfolio site, with case studies for four projects and a burger you can take apart.

**[See it live](https://david-ogik-portfolio.vercel.app/)**

## Run it

You need Node.js 20 or newer and [pnpm](https://pnpm.io).

```bash
pnpm install
pnpm dev
```

Then open [http://localhost:3000](http://localhost:3000).

The contact form sends email through [Resend](https://resend.com). Put your key in `.env.local` as `RESEND_API_KEY`. Without it, messages are printed in the terminal instead of being sent.

## Change it

- `lib/data/project.ts`: the projects, their text, colours and links
- `lib/site.ts`: email, social links and the site address
- `components/home/SixfoldStage.tsx`: the burger that comes apart as you scroll, using art from [Sixfold](https://github.com/David-Samson401/sixfold-burger)
- `app/globals.css`: colours, type and shared styles
- `public/images/projects/`: project screenshots

Built with Next.js, React, TypeScript, Tailwind CSS and Motion.
